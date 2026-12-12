import React, { useState } from 'react';
import {
  AYURVEDIC_REMEDIES,
  DAILY_ROUTINE_STEPS,
  FIVE_FOUNDATIONS,
  NATION_CHAIN,
  PARENT_ROLES,
  REFERENCE_POSTER_SRC,
  SlideDefinition,
  TEACHER_ROLES,
  VILLAGE_ACTION_STAGES,
} from '../data/slides';

interface SlideViewProps {
  slide: SlideDefinition;
  isActive: boolean;
  onJumpToSlide: (index: number) => void;
  onOpenLightbox: (src: string, caption: string) => void;
  onOpenOverview: () => void;
  onReturnToCover?: () => void;
}

export const SlideView: React.FC<SlideViewProps> = ({
  slide,
  isActive,
  onJumpToSlide,
  onOpenLightbox,
  onOpenOverview,
  onReturnToCover,
}) => {
  const [selectedFoundation, setSelectedFoundation] = useState<string>(FIVE_FOUNDATIONS[0].id);
  const [selectedRoutine, setSelectedRoutine] = useState<string>(DAILY_ROUTINE_STEPS[0].id);
  const [roleView, setRoleView] = useState<'both' | 'parents' | 'teachers'>('both');
  const [selectedRemedy, setSelectedRemedy] = useState<string>(AYURVEDIC_REMEDIES[0].id);
  const [selectedStage, setSelectedStage] = useState<string>(VILLAGE_ACTION_STAGES[0].id);
  const [waveIdx, setWaveIdx] = useState<number>(-1);
  const [focusedBullet, setFocusedBullet] = useState<number | null>(null);

  const activeFoundation =
    FIVE_FOUNDATIONS.find((f) => f.id === selectedFoundation) ?? FIVE_FOUNDATIONS[0];
  const activeRoutine =
    DAILY_ROUTINE_STEPS.find((r) => r.id === selectedRoutine) ?? DAILY_ROUTINE_STEPS[0];
  const activeRemedy =
    AYURVEDIC_REMEDIES.find((r) => r.id === selectedRemedy) ?? AYURVEDIC_REMEDIES[0];
  const activeStage =
    VILLAGE_ACTION_STAGES.find((s) => s.id === selectedStage) ?? VILLAGE_ACTION_STAGES[0];

  const playNationWave = (startAt = 0) => {
    NATION_CHAIN.slice(startAt).forEach((_, offset) => {
      window.setTimeout(() => {
        setWaveIdx(startAt + offset);
      }, offset * 220);
    });
  };

  return (
    <section
      aria-label={`Slide ${slide.id}: ${slide.title}`}
      aria-hidden={!isActive}
      data-slide-id={slide.id}
      className="slide-panel relative flex h-screen w-screen shrink-0 items-center justify-center overflow-hidden bg-transparent px-5 pb-16 pt-20 sm:px-10 lg:px-[5.5vw] lg:pb-16 lg:pt-20"
    >
      <div className="relative h-full max-h-[780px] w-full max-w-[1360px] overflow-y-auto lg:overflow-visible">
        {/* ==============================================================
            SLIDE 1: APHC — VISION AND MISSION (Exact 00:01 Cover Composition)
            Left: Bold Display + Mission + Big Mini Poster + Begin CTA
            Right: Open stage for dramatic moving 3D Fluid Sculpture + Big Schoolchildren Pill
            ============================================================== */}
        {slide.layout === 'vision' && (
          <div className="grid h-full grid-cols-1 items-center gap-8 lg:grid-cols-[1.08fr_0.92fr]">
            <div className="flex h-full max-h-[620px] flex-col justify-between gap-5">
              <div className="text-xs font-semibold tracking-[0.09em] text-[#71717a] uppercase" data-depth="0.6">
                Shanti Community Initiative · Ayurvedic Primary Health Care
              </div>

              <div data-depth="1.0">
                <h1 className="font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] text-[#18181b] uppercase sm:text-6xl lg:text-[4.8rem]">
                  AYURVEDIC
                  <br />
                  PRIMARY
                  <br />
                  HEALTH CARE
                </h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3a3a40] sm:text-lg">
                  <strong className="font-semibold text-[#18181b]">Vision &amp; Mission:</strong>{' '}
                  Healthy Children, Healthy Families, Healthy Communities — for school children,
                  parents, teachers, and adjacent villages.
                </p>
                <p className="mt-2 max-w-xl text-sm font-medium text-[#1e7e53]">
                  “To promote Ayurvedic Primary Health Care for a healthy, happy and compassionate
                  community.”
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5" data-depth="0.8">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox(
                      REFERENCE_POSTER_SRC,
                      'Ayurvedic Primary Health Care — Complete 16-Card Reference Poster'
                    )
                  }
                  className="inline-flex items-center gap-3 rounded-full border border-[#18181b]/15 bg-white/90 py-1.5 pl-1.5 pr-4 text-left shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#18181b]"
                >
                  <img
                    src={REFERENCE_POSTER_SRC}
                    alt="Thumbnail of full 16-card APHC reference poster"
                    referrerPolicy="no-referrer"
                    className="h-11 w-16 rounded-full object-cover"
                  />
                  <div>
                    <div className="text-xs font-bold text-[#18181b]">16-Card Reference Poster</div>
                    <div className="text-[11px] text-[#71717a]">
                      Health Care Begins at the Grassroots · Click to expand
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onJumpToSlide(1)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#19191c] px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-opacity hover:opacity-88 whitespace-nowrap shrink-0"
                >
                  <span>Scroll or Click to Begin →</span>
                </button>
              </div>
            </div>

            {/* Right stage: leaves top/center open for the dramatic 3D Fluid Sculpture + anchored sunlit schoolchildren pill */}
            <div className="hidden h-full flex-col items-end justify-end pb-2 lg:flex" data-depth="1.3">
              <button
                type="button"
                onClick={() => onOpenLightbox(slide.bgImage, slide.bgImageAlt)}
                aria-label="Expand sunlit schoolchildren photograph"
                className="photo-mask mask-pill h-[205px] w-full max-w-[440px] border-2 border-white/85"
              >
                <img
                  src={slide.bgImage}
                  alt={slide.bgImageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-right"
                />
              </button>
              <div className="mt-3 rounded-full bg-[#19191c]/90 px-4 py-1.5 text-xs font-semibold text-white shadow-md">
                Move cursor or click to interact with the 3D sculpture · Prevention is Better than Cure
              </div>
            </div>
          </div>
        )}

        {/* ==============================================================
            SLIDE 2: WHY BEGIN WITH CHILDREN, FAMILIES & SCHOOLS? (00:05 Layout)
            Top-left: Open for Hollow 3D Fluid Ring | Top-right: 2x2 Numbered Points
            Bottom: Bold Title + Giant Stadium-Pill Schoolchildren Photograph
            ============================================================== */}
        {slide.layout === 'why-begin' && (
          <div className="grid h-full grid-rows-[1fr_auto] gap-6">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[0.40fr_0.60fr]">
              <div className="hidden lg:block" aria-hidden="true">
                {/* Open stage for Top-Left Hollow 3D Fluid Ring */}
              </div>

              <div className="space-y-4" data-depth="1.15">
                <div className="text-xs font-semibold tracking-[0.09em] text-[#71717a] uppercase">
                  02 · The Case for Early Prevention
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {slide.bullets.map((bullet, idx) => (
                    <button
                      key={bullet}
                      type="button"
                      onClick={() => setFocusedBullet(focusedBullet === idx ? null : idx)}
                      className={`flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all duration-200 ${
                        focusedBullet === idx
                          ? 'border-[#18181b] bg-[#19191c] text-white shadow-lg'
                          : 'border-[#18181b]/10 bg-white/86 text-[#18181b] backdrop-blur-sm hover:-translate-y-0.5 hover:border-[#18181b]/40'
                      }`}
                    >
                      <span
                        className={`font-mono-tabular text-sm font-bold ${
                          focusedBullet === idx ? 'text-[#6ee7b7]' : 'text-[#71717a]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-medium leading-snug">{bullet}</span>
                    </button>
                  ))}
                </div>
                <div className="inline-flex rounded-full bg-[#19191c] px-5 py-2 text-xs font-semibold text-white shadow-md">
                  {slide.motto}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[0.95fr_1.05fr]">
              <h2
                className="font-display text-3xl font-bold leading-[1.03] tracking-[-0.028em] text-[#18181b] sm:text-5xl lg:text-[3.4rem]"
                style={{ textWrap: 'balance' }}
                data-depth="0.85"
              >
                Why Begin with
                <br />
                Children, Families
                <br />
                &amp; Schools?
              </h2>

              <button
                type="button"
                onClick={() => onOpenLightbox(slide.featureImage, slide.featureCaption)}
                aria-label="Expand sunlit schoolchildren photograph"
                className="photo-mask mask-pill h-[200px] w-full max-w-[650px] justify-self-end border-2 border-white/85 sm:h-[240px]"
                data-depth="1.35"
              >
                <img
                  src={slide.featureImage}
                  alt={slide.featureImageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-right"
                />
              </button>
            </div>
          </div>
        )}

        {/* ==============================================================
            SLIDE 3: FIVE FOUNDATIONS OF AYURVEDIC HEALTH (00:16 Pill Capsule + Black Pillars)
            Top-left: Open for Graceful 3D Fluid Splash
            Center: Bold Title + Big Panoramic Herb Capsule + Interactive 5-Foundation Black Pills
            ============================================================== */}
        {slide.layout === 'five-foundations' && (
          <div className="flex h-full flex-col items-center justify-center gap-5 text-center">
            <div data-depth="0.8">
              <div className="text-xs font-semibold tracking-[0.09em] text-[#71717a] uppercase">
                03 · Key Principles of APHC
              </div>
              <h2 className="font-display mt-1.5 text-3xl font-bold leading-[1.03] tracking-[-0.028em] text-[#18181b] sm:text-5xl lg:text-[3.6rem]">
                Five Foundations of Ayurvedic Health
              </h2>
            </div>

            {/* Huge Pill-Shaped Panoramic Herb Photograph */}
            <button
              type="button"
              onClick={() => onOpenLightbox(slide.featureImage, slide.featureCaption)}
              aria-label="Expand Ayurvedic mortar and fresh herbs photograph"
              className="photo-mask mask-pill h-[155px] w-full max-w-[780px] border-2 border-white/90 sm:h-[195px]"
              data-depth="1.05"
            >
              <img
                src={slide.featureImage}
                alt={slide.featureImageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </button>

            {/* Interactive 5 Foundations Black Pill Selector */}
            <div
              role="tablist"
              aria-label="Five foundations of Ayurvedic health"
              className="grid w-full max-w-[1140px] grid-cols-2 gap-3 sm:grid-cols-5"
              data-depth="1.25"
            >
              {FIVE_FOUNDATIONS.map((pillar) => {
                const active = pillar.id === activeFoundation.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedFoundation(pillar.id)}
                    className={`flex flex-col items-center gap-2 rounded-2xl p-3 text-center transition-all duration-200 ${
                      active
                        ? 'bg-[#18181b]/[0.06] -translate-y-1 shadow-sm'
                        : 'bg-white/75 backdrop-blur-sm hover:bg-[#18181b]/[0.04]'
                    }`}
                  >
                    <span
                      className={`w-full rounded-full px-3 py-2 text-xs font-bold tracking-wide transition-colors ${
                        active
                          ? 'bg-[#19191c] text-white shadow-md'
                          : 'bg-[#18181b]/10 text-[#18181b] hover:bg-[#19191c] hover:text-white'
                      }`}
                    >
                      {pillar.sanskrit}
                    </span>
                    <span className="text-xs font-bold text-[#18181b]">{pillar.title}</span>
                  </button>
                );
              })}
            </div>

            <div
              className="w-full max-w-[820px] rounded-2xl border border-[#18181b]/10 bg-white/90 px-6 py-3.5 text-left shadow-sm backdrop-blur-sm"
              data-depth="1.35"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-sm font-bold text-[#18181b]">
                  {activeFoundation.sanskrit} — {activeFoundation.title}
                </span>
                <span className="text-xs font-semibold text-[#1e7e53]">{slide.motto}</span>
              </div>
              <p className="mt-1 text-sm text-[#3a3a40]">
                {activeFoundation.summary} <strong className="text-[#18181b]">{activeFoundation.dailyCue}</strong>
              </p>
            </div>
          </div>
        )}

        {/* ==============================================================
            SLIDE 4: HEALTHY HABITS FOR SCHOOL CHILDREN (00:08 Intro Layout)
            Top-right: Open for Ruffled Multi-Lobe 3D Bloom
            Top-left: Editorial Bullets + Daily Routine | Bottom: Bold Title + Giant Yoga Pill Photo
            ============================================================== */}
        {slide.layout === 'school-habits' && (
          <div className="grid h-full grid-rows-[1fr_auto] gap-5">
            <div className="max-w-[600px]" data-depth="0.95">
              <div className="text-xs font-semibold tracking-[0.09em] text-[#71717a] uppercase">
                04 · For School Children &amp; Daily Routine
              </div>

              <ul className="mt-3 space-y-1.5">
                {slide.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="relative rounded-lg bg-white/75 py-1.5 pl-6 pr-3 text-sm font-medium text-[#27272a] backdrop-blur-xs sm:text-base"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-2.5 top-3.5 h-1.5 w-1.5 rounded-full bg-[#18181b]"
                    />
                    {bullet}
                  </li>
                ))}
              </ul>

              {/* Interactive Daily Healthy Routine Pills */}
              <div className="mt-3.5 flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Daily routine stages">
                {DAILY_ROUTINE_STEPS.map((step) => {
                  const active = step.id === activeRoutine.id;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedRoutine(step.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#19191c] text-white shadow-sm'
                          : 'border border-[#18181b]/15 bg-white/90 text-[#18181b] hover:border-[#18181b]'
                      }`}
                    >
                      {step.time}: {step.title.split(' ')[0]}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 rounded-xl bg-white/85 px-3.5 py-2 text-xs font-medium text-[#3a3a40] backdrop-blur-xs">
                <strong className="text-[#18181b]">{activeRoutine.title}:</strong>{' '}
                {activeRoutine.detail}
              </p>
            </div>

            <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <h2
                className="font-display text-3xl font-bold leading-[1.03] tracking-[-0.028em] text-[#18181b] sm:text-5xl lg:text-[3.5rem]"
                style={{ textWrap: 'balance' }}
                data-depth="0.75"
              >
                Healthy Habits
                <br />
                for School Children
              </h2>

              <button
                type="button"
                onClick={() => onOpenLightbox(slide.featureImage, slide.featureCaption)}
                aria-label="Expand children practicing sunrise yoga photograph"
                className="photo-mask mask-pill h-[200px] w-full max-w-[540px] justify-self-end border-2 border-white/90 sm:h-[260px]"
                data-depth="1.35"
              >
                <img
                  src={slide.featureImage}
                  alt={slide.featureImageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-right"
                />
              </button>
            </div>
          </div>
        )}

        {/* ==============================================================
            SLIDE 5: HEALTHY NUTRITION & HOME COOKING (00:21 Circle Cutout Layout)
            Right: Open for Detached 3D Sphere + Fluid Sculpture
            Left/Center: Bold Title + Giant Circle Harvest Cutout + 5 Nutrition Principles
            ============================================================== */}
        {slide.layout === 'nutrition' && (
          <div className="flex h-full flex-col justify-center gap-6">
            <div data-depth="0.8">
              <div className="text-xs font-semibold tracking-[0.09em] text-[#71717a] uppercase">
                05 · Healthy Nutrition – The Ayurvedic Way
              </div>
              <h2 className="font-display mt-1.5 text-3xl font-bold leading-[1.03] tracking-[-0.028em] text-[#18181b] sm:text-5xl lg:text-[3.8rem]">
                Healthy Nutrition &amp;
                <br />
                Home Cooking
              </h2>
            </div>

            <div
              className="grid max-w-[880px] grid-cols-1 items-center gap-8 md:grid-cols-[auto_1fr]"
              data-depth="1.15"
            >
              <button
                type="button"
                onClick={() => onOpenLightbox(slide.featureImage, slide.featureCaption)}
                aria-label="Expand fresh seasonal harvest basket photograph"
                className="photo-mask mask-circle h-[210px] w-[210px] border-4 border-white/95 sm:h-[255px] sm:w-[255px]"
              >
                <img
                  src={slide.featureImage}
                  alt={slide.featureImageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </button>

              <div className="rounded-2xl bg-white/86 p-5 shadow-sm backdrop-blur-sm">
                <ul className="space-y-2.5">
                  {slide.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="relative pl-5 text-sm font-medium leading-relaxed text-[#27272a] sm:text-base"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-2.5 h-2 w-2 rounded-full bg-[#18181b]"
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 inline-flex rounded-full bg-[#19191c] px-5 py-2 text-xs font-semibold text-white shadow-md">
                  {slide.motto} · Fresh Seasonal Local Food
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==============================================================
            SLIDE 6: ROLES OF PARENTS AND TEACHERS (00:12 Charcoal Block Split Layout)
            Bottom-right: Open for Hollow Twisted 3D Ribbon Loop
            Top: Giant Stadium-Pill Family Cooking Photo + Signature Charcoal Editorial Block
            Bottom-left: Bold Display Heading
            ============================================================== */}
        {slide.layout === 'parents-teachers' && (
          <div className="grid h-full grid-rows-[1.12fr_0.88fr] gap-6">
            <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[0.92fr_1.08fr]">
              <button
                type="button"
                onClick={() => onOpenLightbox(slide.featureImage, slide.featureCaption)}
                aria-label="Expand parents and child preparing fresh vegetables photograph"
                className="photo-mask mask-pill h-[215px] w-full max-w-[490px] border-2 border-white/90 sm:h-[268px]"
                data-depth="0.9"
              >
                <img
                  src={slide.featureImage}
                  alt={slide.featureImageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </button>

              {/* Signature Charcoal Editorial Block (#231f20) from provided codebase */}
              <div
                className="rounded-md bg-[#231f20] p-6 text-white shadow-2xl sm:p-8"
                data-depth="1.28"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3.5">
                  <span className="text-xs font-semibold tracking-[0.09em] text-white/70 uppercase">
                    Shared Stewardship
                  </span>
                  <div className="inline-flex items-center gap-1" role="tablist" aria-label="Focus role view">
                    {(
                      [
                        { id: 'both', label: 'Both Roles' },
                        { id: 'parents', label: 'For Parents' },
                        { id: 'teachers', label: 'For Teachers' },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={roleView === tab.id}
                        onClick={() => setRoleView(tab.id)}
                        className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          roleView === tab.id
                            ? 'bg-white text-[#18181b]'
                            : 'text-white/75 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {(roleView === 'both' || roleView === 'parents') && (
                    <div className={roleView === 'parents' ? 'sm:col-span-2' : ''}>
                      <div className="text-xs font-bold tracking-wider text-[#6ee7b7] uppercase">
                        For Parents (At Home)
                      </div>
                      <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-white/90 sm:text-sm">
                        {PARENT_ROLES.map((item) => (
                          <li key={item} className="relative pl-3.5">
                            <span className="absolute left-0 top-2 h-1.5 w-1.5 rounded-full bg-white" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {(roleView === 'both' || roleView === 'teachers') && (
                    <div className={roleView === 'teachers' ? 'sm:col-span-2' : ''}>
                      <div className="text-xs font-bold tracking-wider text-[#fde047] uppercase">
                        For Teachers (In School)
                      </div>
                      <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-white/90 sm:text-sm">
                        {TEACHER_ROLES.map((item) => (
                          <li key={item} className="relative pl-3.5">
                            <span className="absolute left-0 top-2 h-1.5 w-1.5 rounded-full bg-white" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-4 border-t border-white/15 pt-3 text-xs font-bold tracking-wide text-white">
                  {slide.motto}
                </div>
              </div>
            </div>

            <div className="flex items-end" data-depth="0.8">
              <div>
                <div className="text-xs font-semibold tracking-[0.09em] text-[#71717a] uppercase">
                  06 · Home &amp; School Partnership
                </div>
                <h2 className="font-display mt-1 text-3xl font-bold leading-[1.03] tracking-[-0.028em] text-[#18181b] sm:text-5xl lg:text-[3.6rem]">
                  Roles of Parents
                  <br />
                  and Teachers
                </h2>
              </div>
            </div>
          </div>
        )}

        {/* ==============================================================
            SLIDE 7: EMOTIONAL WELLBEING, YOGA & SAFE SELF-CARE (00:25 Chamfer Layout)
            Right: Open for Hollow 4-Lobe 3D Sculptural Loop
            Left: Big Chamfered Photograph + Bold Title + Interactive Ayurvedic Remedy Pills
            ============================================================== */}
        {slide.layout === 'wellbeing-remedies' && (
          <div className="flex h-full max-w-[800px] flex-col justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenLightbox(slide.featureImage, slide.featureCaption)}
              aria-label="Expand Ayurvedic herbs and spices photograph"
              className="photo-mask mask-chamfer h-[195px] w-full max-w-[540px] border-2 border-white/90 sm:h-[235px]"
              data-depth="0.9"
            >
              <img
                src={slide.featureImage}
                alt={slide.featureImageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </button>

            <div data-depth="1.05">
              <div className="text-xs font-semibold tracking-[0.09em] text-[#71717a] uppercase">
                07 · Yoga, Wellness &amp; Safe Natural Home Care
              </div>
              <h2 className="font-display mt-1 text-3xl font-bold leading-[1.04] tracking-[-0.028em] text-[#18181b] sm:text-5xl">
                Emotional Wellbeing, Yoga &amp; Safe Self-Care
              </h2>
            </div>

            {/* Interactive Remedy Pills (matching 00:25 APHC stage pills) */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Ayurvedic home remedies" data-depth="1.2">
              {AYURVEDIC_REMEDIES.map((remedy, idx) => {
                const active = remedy.id === activeRemedy.id;
                return (
                  <button
                    key={remedy.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedRemedy(remedy.id)}
                    className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                      active
                        ? 'border-[#19191c] bg-[#19191c] text-white shadow-sm'
                        : 'border-[#18181b]/20 bg-white/90 text-[#18181b] hover:border-[#18181b]'
                    }`}
                  >
                    0{idx + 1} {remedy.ailment}
                  </button>
                );
              })}
            </div>

            <div
              className="grid grid-cols-1 gap-2.5 rounded-2xl border border-[#18181b]/10 bg-white/90 p-4 shadow-sm backdrop-blur-sm sm:grid-cols-2"
              data-depth="1.32"
            >
              <div>
                <div className="text-xs font-bold text-[#1e7e53] uppercase">
                  {activeRemedy.ailment} · {activeRemedy.remedy}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#3a3a40] sm:text-sm">
                  {activeRemedy.note}
                </p>
              </div>
              <div className="border-t border-[#18181b]/10 pt-2.5 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
                <div className="text-xs font-bold text-[#18181b] uppercase">Yoga &amp; Calm Mind</div>
                <p className="mt-1 text-xs leading-relaxed text-[#3a3a40] sm:text-sm">
                  Improves concentration, reduces stress &amp; anxiety, and builds strength and
                  flexibility. Always consult qualified doctors for persistent symptoms.
                </p>
              </div>
            </div>

            <div data-depth="1.4">
              <span className="inline-flex rounded-full bg-[#19191c] px-5 py-2 text-xs font-semibold text-white shadow-md">
                {slide.motto}
              </span>
            </div>
          </div>
        )}

        {/* ==============================================================
            SLIDE 8: SCHOOL-TO-VILLAGE COMMUNITY PROGRAMME (00:33 Creativity Split)
            Top-left: Open for Lush Organic 3D Cloud
            Top-right: Giant Stadium-Pill Village Gathering Photo
            Bottom: Bold Title + Interactive 2x2 Community Action Plan Chips
            ============================================================== */}
        {slide.layout === 'school-to-village' && (
          <div className="grid h-full grid-rows-[1fr_1fr] gap-6">
            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => onOpenLightbox(slide.featureImage, slide.featureCaption)}
                aria-label="Expand village community gathering photograph"
                className="photo-mask mask-pill h-[200px] w-full max-w-[580px] border-2 border-white/90 sm:h-[260px]"
                data-depth="1.3"
              >
                <img
                  src={slide.featureImage}
                  alt={slide.featureImageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </button>
            </div>

            <div className="grid grid-cols-1 items-end gap-7 lg:grid-cols-[0.88fr_1.12fr]">
              <div data-depth="0.8">
                <div className="text-xs font-semibold tracking-[0.09em] text-[#71717a] uppercase">
                  08 · Adjacent Villages &amp; Grassroots Action
                </div>
                <h2 className="font-display mt-1 text-3xl font-bold leading-[1.03] tracking-[-0.028em] text-[#18181b] sm:text-5xl lg:text-[3.5rem]">
                  School-to-Village
                  <br />
                  Programme
                </h2>
                <div className="mt-3.5 inline-flex rounded-full bg-[#19191c] px-5 py-2 text-xs font-semibold text-white shadow-md">
                  {slide.motto}
                </div>
              </div>

              <div data-depth="1.18">
                <div className="mb-2.5 text-xs font-semibold tracking-[0.09em] text-[#71717a] uppercase">
                  Community Action Plan · Click a Pillar
                </div>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2" role="tablist" aria-label="Community action plan stages">
                  {VILLAGE_ACTION_STAGES.map((stage) => {
                    const active = stage.id === activeStage.id;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedStage(stage.id)}
                        className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition-all duration-200 ${
                          active
                            ? 'border-[#19191c] bg-[#19191c] text-white -translate-y-0.5 shadow-md'
                            : 'border-[#18181b]/12 bg-white/90 text-[#18181b] hover:border-[#18181b]'
                        }`}
                      >
                        <span className="font-mono-tabular text-xs opacity-60">{stage.number}</span>
                        <span>{stage.title}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2.5 rounded-xl border border-[#18181b]/10 bg-white/90 px-4 py-2.5 text-xs font-medium leading-relaxed text-[#3a3a40] backdrop-blur-sm">
                  <strong className="text-[#18181b]">{activeStage.title}:</strong>{' '}
                  {activeStage.detail}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ==============================================================
            SLIDE 9: WORKING TOGETHER FOR A HEALTHIER NATION (00:41 + 00:46 Finale)
            Left edge: Open for Grand Sweeping 3D Fluid Wave
            Right: Bold Title + 4 Numbered Black Pills Cascade + Expandable 16-Card Poster
            ============================================================== */}
        {slide.layout === 'healthier-nation' && (
          <div className="grid h-full grid-cols-1 items-center gap-6 lg:grid-cols-[0.26fr_0.74fr]">
            <div className="hidden lg:block" aria-hidden="true">
              {/* Open stage for Grand Sweeping Left-Edge 3D Fluid Wave */}
            </div>

            <div className="flex flex-col justify-center gap-5">
              <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[1.08fr_0.92fr]">
                <div data-depth="0.95">
                  <div className="text-xs font-semibold tracking-[0.09em] text-[#71717a] uppercase">
                    09 · Prevention Is Better Than Cure
                  </div>
                  <h2 className="font-display mt-1.5 text-3xl font-bold leading-[1.02] tracking-[-0.028em] text-[#18181b] sm:text-5xl lg:text-[3.5rem]">
                    Working Together for a Healthier Nation
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#3a3a40] sm:text-base">
                    For healthy children, healthy families, healthy villages, and a healthy nation —
                    becoming active partners in building a healthier, happier society.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => playNationWave(0)}
                      className="inline-flex min-h-[40px] items-center rounded-full bg-[#19191c] px-5 py-2 text-xs font-semibold text-white shadow-md transition-opacity hover:opacity-88 whitespace-nowrap shrink-0"
                    >
                      Health Care Begins at the Grassroots ✦
                    </button>
                    <button
                      type="button"
                      onClick={() => (onReturnToCover ? onReturnToCover() : onJumpToSlide(0))}
                      className="inline-flex min-h-[40px] items-center rounded-full border border-[#18181b]/20 bg-white/90 px-4 py-2 text-xs font-semibold text-[#18181b] transition-colors hover:border-[#18181b] whitespace-nowrap shrink-0"
                    >
                      ← Replay Presentation
                    </button>
                    <button
                      type="button"
                      onClick={onOpenOverview}
                      className="inline-flex min-h-[40px] items-center rounded-full border border-[#18181b]/20 bg-white/90 px-4 py-2 text-xs font-semibold text-[#18181b] transition-colors hover:border-[#18181b] whitespace-nowrap shrink-0"
                    >
                      All Slides
                    </button>
                  </div>
                </div>

                {/* Big Expandable 16-Card Visual Poster Card */}
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox(
                      REFERENCE_POSTER_SRC,
                      'Ayurvedic Primary Health Care — Full 16-Panel Community Poster'
                    )
                  }
                  aria-label="Expand full 16-card APHC visual reference poster"
                  className="photo-mask mask-poster w-full max-w-[430px] justify-self-center p-2"
                  data-depth="1.35"
                >
                  <img
                    src={REFERENCE_POSTER_SRC}
                    alt={slide.featureImageAlt}
                    referrerPolicy="no-referrer"
                    className="aspect-[3/2] w-full rounded-2xl object-cover"
                  />
                  <div className="px-2 pb-1 pt-2 text-center text-xs font-semibold text-[#18181b]">
                    Full 16-Card APHC Community Poster · Click to Expand
                  </div>
                </button>
              </div>

              {/* 4 Numbered Black Pills Interactive Wave Cascade (00:41 layout) */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" data-depth="1.2">
                {NATION_CHAIN.map((item, idx) => {
                  const active = waveIdx === idx;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => playNationWave(idx)}
                      className={`flex flex-col items-center gap-2 rounded-2xl p-3 text-center transition-all duration-300 ${
                        active
                          ? 'bg-[#18181b]/[0.06] -translate-y-1.5 shadow-sm'
                          : 'bg-white/80 backdrop-blur-sm hover:-translate-y-1 hover:bg-[#18181b]/[0.04]'
                      }`}
                    >
                      <span
                        className={`font-mono-tabular rounded-full px-6 py-1.5 text-xs font-bold text-white transition-all duration-300 ${
                          active ? 'scale-110 bg-[#1e7e53]' : 'bg-[#19191c]'
                        }`}
                      >
                        {item.step}
                      </span>
                      <span className="text-xs font-bold text-[#18181b]">{item.heading}</span>
                      <span className="text-[11px] leading-snug text-[#3a3a40]">{item.text}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
