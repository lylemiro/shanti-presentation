import React, { useState } from 'react';
import { ArrowRight, Download, Expand, LayoutGrid, Maximize2, Minimize2 } from 'lucide-react';
import { COVER_MAIN_PHOTO_SRC } from '../data/slides';

interface CoverScreenProps {
  visible: boolean;
  totalSlides: number;
  isFullscreen: boolean;
  onStart: () => void;
  onOpenOverview: () => void;
  onToggleFullscreen: () => void;
  onOpenLightbox: (src: string, caption: string) => void;
}

export const CoverScreen: React.FC<CoverScreenProps> = ({
  visible,
  totalSlides,
  isFullscreen,
  onStart,
  onOpenOverview,
  onToggleFullscreen,
  onOpenLightbox,
}) => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      aria-label="Presentation Cover — Ayurvedic Primary Health Care"
      aria-hidden={!visible}
      data-testid="cover-screen"
      className={`fixed inset-0 z-40 flex h-screen w-screen flex-col justify-between overflow-hidden bg-[#f7faf5] transition-all duration-500 ease-out ${
        visible
          ? 'pointer-events-auto scale-100 opacity-100'
          : 'pointer-events-none scale-[1.02] opacity-0'
      }`}
    >
      {/* Soft ambient botanical backdrop echoing the cover artwork without competing with it */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {!imageFailed && (
          <img
            src={COVER_MAIN_PHOTO_SRC}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full scale-110 object-cover opacity-[0.14] blur-3xl saturate-125"
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 44%, rgba(255,255,255,0.52) 0%, rgba(246,250,244,0.82) 68%, rgba(236,245,233,0.94) 100%)',
          }}
        />
      </div>

      {/* Minimalist Top Bar */}
      <header className="relative z-10 flex shrink-0 items-center justify-between gap-4 px-4 pt-3 sm:px-8 sm:pt-4">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-tight text-[#14532D] sm:text-sm whitespace-nowrap shrink-0">
          <span className="font-display font-bold">Shanti APHC</span>
          <span className="hidden text-[#57534E]/60 sm:inline" aria-hidden="true">
            ·
          </span>
          <span className="hidden font-normal text-[#3f3f46] sm:inline">
            Ayurvedic Primary Health Care
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenOverview}
            disabled={!visible}
            aria-label={`Open all ${totalSlides} slides overview`}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#14532D]/15 bg-white/85 px-3 py-1.5 text-xs font-semibold text-[#18181b] backdrop-blur-sm transition-colors hover:border-[#14532D]/40 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] whitespace-nowrap shrink-0"
          >
            <LayoutGrid className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
            <span>Overview</span>
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            disabled={!visible}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#14532D]/15 bg-white/85 px-3 py-1.5 text-xs font-semibold text-[#18181b] backdrop-blur-sm transition-colors hover:border-[#14532D]/40 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] whitespace-nowrap shrink-0"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}</span>
          </button>
        </div>
      </header>

      {/* Dominant Centerpiece Cover Main Photo — Maximized for Full Viewport Presence */}
      <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center px-3 py-2 sm:px-6 sm:py-3">
        <div className="group relative flex h-full max-h-full w-full items-center justify-center">
          {!imageFailed ? (
            <button
              type="button"
              disabled={!visible}
              onClick={() =>
                onOpenLightbox(
                  COVER_MAIN_PHOTO_SRC,
                  'Ayurvedic Primary Health Care — Self-Care Today, Healthier Generations Tomorrow'
                )
              }
              aria-label="Inspect cover main photo in full screen"
              className="relative flex max-h-full max-w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-2xl bg-white shadow-[0_28px_80px_rgba(20,83,45,0.20)] ring-1 ring-[#14532D]/15 transition-transform duration-300 ease-out hover:scale-[1.008] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
            >
              <img
                src={COVER_MAIN_PHOTO_SRC}
                alt="Ayurvedic Primary Health Care cover poster showing smiling school children, Ayurvedic lifestyle, yoga and meditation, home remedies, food and nutrition, good night sleep, and the ripple effect from healthier students to healthier families, schools, community, and society"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="block h-[min(80vh,92vw)] w-auto max-h-[calc(100vh-132px)] max-w-[95vw] object-contain sm:h-[min(84vh,90vw)] sm:max-h-[calc(100vh-136px)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-lg bg-[#18181b]/75 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
              >
                <Expand className="h-3.5 w-3.5" />
                <span>Zoom</span>
              </span>
            </button>
          ) : (
            <div className="flex max-h-[78vh] w-full max-w-2xl flex-col items-center justify-center rounded-2xl border border-[#14532D]/20 bg-white px-8 py-16 text-center shadow-xl">
              <p className="text-xs font-semibold text-[#1e7e53]">Shanti Community Initiative</p>
              <h1 className="font-display mt-2 text-3xl font-extrabold text-[#18181b] sm:text-5xl">
                Ayurvedic Primary Health Care
              </h1>
              <p className="mt-3 max-w-md text-sm text-[#3a3a40]">
                The Ancient Wisdom of Preventive Health Care — Self-Care Today, Healthier
                Generations Tomorrow.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Compact Single-Row Launch Footer */}
      <footer className="relative z-10 flex shrink-0 flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4 pb-3.5 pt-1 sm:px-8 sm:pb-4">
        <button
          type="button"
          onClick={onStart}
          disabled={!visible}
          data-testid="start-presentation-btn"
          className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#14532D] px-7 py-2.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(20,83,45,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1B6535] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] whitespace-nowrap shrink-0"
        >
          <span>Start Presentation</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>

        <a
          href={`${import.meta.env.BASE_URL}shanti-presentation.pdf`}
          download="shanti-presentation.pdf"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#14532D]/20 bg-white/85 px-5 py-2.5 text-sm font-semibold text-[#14532D] transition-colors hover:border-[#14532D]/40 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] whitespace-nowrap"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Download PDF</span>
        </a>

        <a
          href={`${import.meta.env.BASE_URL}shanti-presentation.pptx`}
          download="shanti-presentation.pptx"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#14532D]/20 bg-white/85 px-5 py-2.5 text-sm font-semibold text-[#14532D] transition-colors hover:border-[#14532D]/40 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] whitespace-nowrap"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Download PPTX</span>
        </a>

        <div className="hidden items-center gap-2 text-xs text-[#52525b] sm:flex">
          <span className="font-mono-tabular font-medium text-[#18181b]">
            {totalSlides} Slides
          </span>
          <span aria-hidden="true">·</span>
          <span>Press Enter, Space, or → to begin</span>
        </div>
      </footer>
    </section>
  );
};
