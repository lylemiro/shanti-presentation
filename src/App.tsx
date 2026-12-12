import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CoverScreen } from './components/CoverScreen';
import { FluidCanvas } from './components/FluidCanvas';
import { LightboxModal } from './components/LightboxModal';
import { OverviewModal } from './components/OverviewModal';
import { SlideView } from './components/SlideView';
import { SpeakerNotesDrawer } from './components/SpeakerNotesDrawer';
import { SLIDES } from './data/slides';
import {
  FluidPaletteMode,
  clampSlide,
  computeCameraOffsetVw,
  computeMagneticSnap,
  computeParallax,
  computeWheelTarget,
  cycleFluidPalette,
  formatSlideCounter,
  resolveKeyboardAction,
} from './utils/presentation';

interface LightboxState {
  src: string | null;
  caption: string;
}

const PALETTE_LABELS: Record<FluidPaletteMode, string> = {
  'herbal-gold': 'Herbal Gold 3D',
  'morning-dew': 'Morning Dew 3D',
};

export default function App() {
  const totalSlides = SLIDES.length;

  const [showCover, setShowCover] = useState<boolean>(true);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [paletteMode, setPaletteMode] = useState<FluidPaletteMode>('herbal-gold');
  const [overviewOpen, setOverviewOpen] = useState<boolean>(false);
  const [notesOpen, setNotesOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [lightbox, setLightbox] = useState<LightboxState>({ src: null, caption: '' });

  // Refs driving 60fps horizontal match-and-move glide + 3D fluid sculpture morphing
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<number>(0);
  const targetPosRef = useRef<number>(0);
  const activeIdxRef = useRef<number>(0);
  const snapTimerRef = useRef<number | null>(null);
  const wheelAnchorRef = useRef<number>(0);
  const wheelActiveRef = useRef<boolean>(false);
  const showCoverRef = useRef<boolean>(true);
  const coverLockUntilRef = useRef<number>(0);

  const modalOpenRef = useRef<boolean>(false);
  useEffect(() => {
    modalOpenRef.current = overviewOpen || lightbox.src !== null;
  }, [overviewOpen, lightbox.src]);

  useEffect(() => {
    showCoverRef.current = showCover;
  }, [showCover]);

  const jumpToSlide = useCallback(
    (index: number) => {
      if (snapTimerRef.current !== null) {
        window.clearTimeout(snapTimerRef.current);
        snapTimerRef.current = null;
      }
      const clamped = clampSlide(Math.round(index), totalSlides);
      targetPosRef.current = clamped;
      activeIdxRef.current = clamped;
      setActiveIndex(clamped);
    },
    [totalSlides]
  );

  const startPresentation = useCallback(
    (index = 0) => {
      coverLockUntilRef.current = performance.now() + 550;
      showCoverRef.current = false;
      setShowCover(false);
      jumpToSlide(index);
    },
    [jumpToSlide]
  );

  const returnToCover = useCallback(() => {
    coverLockUntilRef.current = performance.now() + 550;
    setNotesOpen(false);
    jumpToSlide(0);
    showCoverRef.current = true;
    setShowCover(true);
  }, [jumpToSlide]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Horizontal panoramic camera loop + layered data-depth parallax
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const slidePanels = Array.from(track.querySelectorAll<HTMLElement>('.slide-panel'));
    const depthItemsPerSlide = slidePanels.map((panel) =>
      Array.from(panel.querySelectorAll<HTMLElement>('[data-depth]')).map((el) => ({
        el,
        depth: parseFloat(el.getAttribute('data-depth') || '1') || 1,
      }))
    );

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.1, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const target = targetPosRef.current;
      let current = progressRef.current;

      const easingRate = prefersReduced ? 16 : 4.2;
      const alpha = 1 - Math.exp(-easingRate * dt);
      current += (target - current) * alpha;
      if (Math.abs(target - current) < 0.0008) {
        current = target;
      }

      progressRef.current = current;
      const offsetVw = computeCameraOffsetVw(current);
      track.style.transform = `translate3d(${offsetVw}vw, 0, 0)`;

      const nearest = Math.round(current);
      if (nearest !== activeIdxRef.current) {
        activeIdxRef.current = nearest;
        setActiveIndex(nearest);
      }

      for (let i = 0; i < depthItemsPerSlide.length; i++) {
        const items = depthItemsPerSlide[i];
        for (let j = 0; j < items.length; j++) {
          const { el, depth } = items[j];
          const { shiftX, opacity, active } = computeParallax(i, current, depth);
          if (active) {
            el.style.transform = `translate3d(${shiftX}px, 0, 0)`;
            el.style.opacity = String(opacity);
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Wheel / Trackpad Magnetic Scrubbing
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (modalOpenRef.current) return;
      if (performance.now() < coverLockUntilRef.current) {
        e.preventDefault();
        return;
      }

      const rawDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;

      if (showCoverRef.current) {
        e.preventDefault();
        if (rawDelta > 18) {
          startPresentation(0);
        }
        return;
      }

      if (window.innerWidth < 1024 && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        return;
      }

      e.preventDefault();

      if (activeIdxRef.current === 0 && progressRef.current <= 0.02 && rawDelta < -45) {
        returnToCover();
        return;
      }

      if (!wheelActiveRef.current) {
        wheelActiveRef.current = true;
        wheelAnchorRef.current = Math.round(progressRef.current);
      }

      targetPosRef.current = computeWheelTarget(
        targetPosRef.current,
        wheelAnchorRef.current,
        rawDelta,
        totalSlides
      );

      if (snapTimerRef.current !== null) {
        window.clearTimeout(snapTimerRef.current);
      }
      snapTimerRef.current = window.setTimeout(() => {
        wheelActiveRef.current = false;
        const snapped = computeMagneticSnap(
          targetPosRef.current,
          wheelAnchorRef.current,
          totalSlides
        );
        targetPosRef.current = snapped;
        activeIdxRef.current = snapped;
        setActiveIndex(snapped);
      }, 140);
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      window.removeEventListener('wheel', onWheel);
      if (snapTimerRef.current !== null) {
        window.clearTimeout(snapTimerRef.current);
      }
    };
  }, [returnToCover, startPresentation, totalSlides]);

  // Touch Swipe Support
  useEffect(() => {
    let startX = 0;
    let startY = 0;
    let startPos = 0;
    let dragging = false;

    const onTouchStart = (e: TouchEvent) => {
      if (modalOpenRef.current || e.touches.length !== 1) return;
      dragging = true;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      startPos = progressRef.current;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!dragging || modalOpenRef.current || showCoverRef.current) return;
      const dx = startX - e.touches[0].clientX;
      const dy = startY - e.touches[0].clientY;
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 12) {
        targetPosRef.current = clampSlide(
          startPos + dx / (window.innerWidth * 0.65),
          totalSlides
        );
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!dragging) return;
      dragging = false;

      if (showCoverRef.current) {
        const endX = e.changedTouches[0]?.clientX ?? startX;
        const endY = e.changedTouches[0]?.clientY ?? startY;
        const dx = startX - endX;
        const dy = startY - endY;
        if (Math.abs(dx) > Math.abs(dy) && dx > 48) {
          startPresentation(0);
        }
        return;
      }

      const delta = targetPosRef.current - Math.round(startPos);
      if (Math.abs(delta) > 0.14) {
        jumpToSlide(Math.round(startPos) + Math.sign(delta));
      } else {
        jumpToSlide(Math.round(targetPosRef.current));
      }
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [jumpToSlide, startPresentation, totalSlides]);

  // Keyboard Navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const targetTag = (e.target as HTMLElement | null)?.tagName;
      if (targetTag === 'INPUT' || targetTag === 'TEXTAREA') return;

      if (showCoverRef.current && !modalOpenRef.current && e.key === 'Enter') {
        e.preventDefault();
        startPresentation(0);
        return;
      }

      const action = resolveKeyboardAction(e.key, modalOpenRef.current, totalSlides);
      if (action.type === 'none') return;

      e.preventDefault();
      if (action.type === 'close-modals') {
        setOverviewOpen(false);
        setLightbox({ src: null, caption: '' });
      } else if (action.type === 'toggle-overview') {
        setOverviewOpen((prev) => !prev);
      } else if (action.type === 'toggle-fullscreen') {
        toggleFullscreen();
      } else if (showCoverRef.current) {
        if (action.type === 'next') {
          startPresentation(0);
        } else if (action.type === 'goto') {
          startPresentation(action.index);
        }
      } else if (action.type === 'next') {
        jumpToSlide(Math.round(targetPosRef.current) + 1);
      } else if (action.type === 'prev') {
        if (Math.round(targetPosRef.current) === 0) {
          returnToCover();
        } else {
          jumpToSlide(Math.round(targetPosRef.current) - 1);
        }
      } else if (action.type === 'goto') {
        jumpToSlide(action.index);
      } else if (action.type === 'toggle-notes') {
        setNotesOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [jumpToSlide, returnToCover, startPresentation, toggleFullscreen, totalSlides]);

  const activeSlide = SLIDES[activeIndex] ?? SLIDES[0];

  return (
    <div
      className="relative h-screen w-screen overflow-hidden bg-white"
      data-active-slide={activeSlide.id}
    >
      {/* LAYER 0 (z-0): Soft Atmospheric Full-Bleed Slide Photograph Backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-white" aria-hidden="true">
        {SLIDES.map((slide, idx) => (
          <img
            key={slide.id}
            src={slide.bgImage}
            alt=""
            referrerPolicy="no-referrer"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              idx === activeIndex ? 'opacity-[0.68]' : 'opacity-0'
            }`}
            style={{ objectPosition: slide.bgPosition ?? 'center center' }}
          />
        ))}
        {/* Soft luminous white gallery wash so the 3D fluid sculpture and crisp ink typography pop cleanly */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.58) 72%, rgba(255,255,255,0.74) 100%)',
          }}
        />
      </div>

      {/* LAYER 1 (z-10): Real-Time Interactive 3D Raymarched Fluid Sculpture (UNOBSTRUCTED) */}
      <FluidCanvas progressRef={progressRef} paletteMode={paletteMode} />

      {/* LAYER 3 (z-30): Minimalist Top Presenter Bar (Exact Codebase HUD) */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-2 px-3 py-3 sm:px-8 sm:py-5 lg:px-11">
        <button
          type="button"
          onClick={returnToCover}
          aria-label="Shanti APHC — Return to Cover"
          className="pointer-events-auto rounded-full border border-[#18181b]/10 bg-white/85 px-3.5 py-1.5 text-xs font-medium text-[#3a3a40] backdrop-blur-md transition-colors hover:border-[#18181b] hover:text-[#18181b] whitespace-nowrap shrink-0 sm:px-4 sm:text-[0.8rem]"
        >
          <span className="sm:hidden">Shanti APHC · Cover</span>
          <span className="hidden sm:inline">Shanti APHC · Cover Photo</span>
        </button>

        <nav
          aria-label="Presentation controls"
          className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-[#18181b]/10 bg-white/88 p-1 shadow-[0_8px_24px_rgba(0,0,0,0.05)] backdrop-blur-md sm:gap-1.5 sm:px-2"
        >
          <button
            type="button"
            onClick={() => setPaletteMode((prev) => cycleFluidPalette(prev))}
            aria-label={`Switch 3D fluid sculpture palette, currently ${PALETTE_LABELS[paletteMode]}`}
            className="hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-[#18181b] transition-colors hover:bg-[#18181b]/[0.07] whitespace-nowrap shrink-0 md:inline-flex"
          >
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{
                background:
                  paletteMode === 'herbal-gold'
                    ? 'linear-gradient(135deg, #f5d042, #22a062, #14532d)'
                    : 'linear-gradient(135deg, #5eead4, #f5b493, #1d7a74)',
              }}
            />
            <span>{PALETTE_LABELS[paletteMode]}</span>
          </button>

          <button
            type="button"
            onClick={() => (activeIndex === 0 ? returnToCover() : jumpToSlide(activeIndex - 1))}
            aria-label={activeIndex === 0 ? 'Return to cover photo' : 'Previous slide'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold text-[#18181b] transition-colors hover:bg-[#18181b]/[0.07]"
          >
            ←
          </button>

          <span
            data-testid="slide-counter"
            className="font-mono-tabular px-1.5 text-xs font-semibold text-[#18181b] whitespace-nowrap shrink-0"
          >
            {formatSlideCounter(activeIndex, totalSlides)}
          </span>

          <button
            type="button"
            onClick={() => jumpToSlide(activeIndex + 1)}
            disabled={activeIndex === totalSlides - 1}
            aria-label="Next slide"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold text-[#18181b] transition-colors hover:bg-[#18181b]/[0.07] disabled:cursor-not-allowed disabled:opacity-35"
          >
            →
          </button>

          <button
            type="button"
            onClick={() => setNotesOpen((prev) => !prev)}
            aria-expanded={notesOpen}
            aria-label="Toggle speaker notes"
            className={`hidden rounded-full px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:inline-flex ${
              notesOpen
                ? 'bg-[#18181b] text-white'
                : 'text-[#18181b] hover:bg-[#18181b]/[0.07]'
            }`}
          >
            Notes
          </button>

          <button
            type="button"
            onClick={() => setOverviewOpen(true)}
            aria-label="Open all 9 slides overview"
            className="rounded-full px-3 py-1.5 text-xs font-semibold text-[#18181b] transition-colors hover:bg-[#18181b]/[0.07] whitespace-nowrap shrink-0"
          >
            Overview
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            className="hidden rounded-full bg-[#18181b] px-3.5 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-88 whitespace-nowrap shrink-0 sm:inline-flex"
          >
            {isFullscreen ? 'Exit' : 'Fullscreen'}
          </button>
        </nav>
      </header>

      {/* LAYER 2 (z-20): Horizontal Panoramic Match-and-Move Stage (TRANSPARENT so 3D Fluid shows cleanly!) */}
      <main className="relative z-20 h-screen w-screen overflow-hidden bg-transparent">
        <div
          ref={trackRef}
          data-testid="camera-track"
          className="flex h-screen bg-transparent will-change-transform"
        >
          {SLIDES.map((slide, idx) => (
            <SlideView
              key={slide.id}
              slide={slide}
              isActive={!showCover && idx === activeIndex}
              onJumpToSlide={jumpToSlide}
              onOpenLightbox={(src, caption) => setLightbox({ src, caption })}
              onOpenOverview={() => setOverviewOpen(true)}
              onReturnToCover={returnToCover}
            />
          ))}
        </div>
      </main>

      {/* Bottom Minimalist Navigation Dots (Exact Codebase Look) */}
      <nav
        aria-label="Slide progress"
        className="fixed bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#18181b]/10 bg-white/88 px-3.5 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.06)] backdrop-blur-md"
      >
        {SLIDES.map((slide, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => jumpToSlide(idx)}
              aria-label={`Go to Slide ${slide.id}: ${slide.shortTitle}`}
              aria-current={active ? 'step' : undefined}
              title={`${slide.numberLabel} · ${slide.shortTitle}`}
              className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181b] ${
                active ? 'w-7 bg-[#18181b]' : 'w-2 bg-[#18181b]/22 hover:scale-125 hover:bg-[#18181b]/55'
              }`}
            />
          );
        })}
      </nav>

      {/* Full-Viewport Cover Photo Stage (Shown Before Presentation Starts) */}
      <CoverScreen
        visible={showCover}
        totalSlides={totalSlides}
        isFullscreen={isFullscreen}
        onStart={() => startPresentation(0)}
        onOpenOverview={() => setOverviewOpen(true)}
        onToggleFullscreen={toggleFullscreen}
        onOpenLightbox={(src, caption) => setLightbox({ src, caption })}
      />

      {/* Speaker Notes Drawer */}
      <SpeakerNotesDrawer
        open={notesOpen}
        slide={activeSlide}
        onClose={() => setNotesOpen(false)}
      />

      {/* 9-Slide Visual Overview Modal */}
      <OverviewModal
        open={overviewOpen}
        slides={SLIDES}
        activeIndex={activeIndex}
        onClose={() => setOverviewOpen(false)}
        onSelectSlide={(idx) => startPresentation(idx)}
        onOpenPoster={(src, caption) => setLightbox({ src, caption })}
        onShowCover={returnToCover}
      />

      {/* Full-Resolution Photo Lightbox */}
      <LightboxModal
        src={lightbox.src}
        caption={lightbox.caption}
        onClose={() => setLightbox({ src: null, caption: '' })}
      />
    </div>
  );
}
