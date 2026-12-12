import React from 'react';
import { BookOpen, Image, X } from 'lucide-react';
import { REFERENCE_POSTER_SRC, SlideDefinition } from '../data/slides';

interface OverviewModalProps {
  open: boolean;
  slides: SlideDefinition[];
  activeIndex: number;
  onClose: () => void;
  onSelectSlide: (index: number) => void;
  onOpenPoster: (src: string, caption: string) => void;
  onShowCover?: () => void;
}

export const OverviewModal: React.FC<OverviewModalProps> = ({
  open,
  slides,
  activeIndex,
  onClose,
  onSelectSlide,
  onOpenPoster,
  onShowCover,
}) => {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="All 9 Slides Overview"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/70 p-4 backdrop-blur-md sm:p-8"
    >
      <div className="flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#1C1917]/10 bg-[#FBF9F5] shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1C1917]/10 px-6 py-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
              Presentation Overview
            </h2>
            <p className="text-xs text-[#57534E]">
              Ayurvedic Primary Health Care · Cover + 9 Slides · Click any slide to jump
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {onShowCover && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onShowCover();
                }}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#14532D]/25 bg-white px-3.5 py-2 text-xs font-semibold text-[#14532D] transition-colors hover:bg-[#14532D] hover:text-white whitespace-nowrap shrink-0"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Cover Photo</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenPoster(
                  REFERENCE_POSTER_SRC,
                  'Ayurvedic Primary Health Care — Full 16-Panel Visual Reference Poster'
                );
              }}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#14532D]/25 bg-white px-3.5 py-2 text-xs font-semibold text-[#14532D] transition-colors hover:bg-[#14532D] hover:text-white whitespace-nowrap shrink-0"
            >
              <Image className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reference Poster</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close slide overview"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1B6535] whitespace-nowrap shrink-0"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 overflow-y-auto p-6 sm:grid-cols-2 lg:grid-cols-3">
          {slides.map((slide, index) => {
            const isCurrent = index === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => {
                  onSelectSlide(index);
                  onClose();
                }}
                className={`group flex flex-col overflow-hidden rounded-xl border text-left transition-all duration-200 hover:-translate-y-0.5 ${
                  isCurrent
                    ? 'border-[#14532D] ring-2 ring-[#14532D]/30 bg-white shadow-md'
                    : 'border-[#1C1917]/12 bg-white/90 hover:border-[#14532D]/50 hover:shadow-sm'
                }`}
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EBE6DF]">
                  <img
                    src={slide.bgImage}
                    alt={slide.bgImageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="font-mono-tabular absolute left-2.5 top-2.5 rounded bg-[#14532D]/90 px-2 py-0.5 text-[11px] font-semibold text-[#F5D042]">
                    {slide.numberLabel}
                  </span>
                </div>
                <div className="p-3.5">
                  <div className="text-sm font-semibold text-[#1C1917]">{slide.title}</div>
                  <p className="mt-1 line-clamp-1 text-xs text-[#57534E]">{slide.motto}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
