import React from 'react';
import { BookOpen, X } from 'lucide-react';
import { SlideDefinition } from '../data/slides';

interface SpeakerNotesDrawerProps {
  open: boolean;
  slide: SlideDefinition;
  onClose: () => void;
}

export const SpeakerNotesDrawer: React.FC<SpeakerNotesDrawerProps> = ({
  open,
  slide,
  onClose,
}) => {
  if (!open) return null;

  return (
    <aside
      aria-label="Presenter speaker notes"
      className="fixed bottom-18 left-1/2 z-40 w-[min(92vw,760px)] -translate-x-1/2 rounded-2xl border border-[#14532D]/20 bg-[#FBF9F5]/96 p-5 shadow-2xl backdrop-blur-md"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#14532D] uppercase">
          <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            Speaker Notes · Slide {slide.numberLabel}: {slide.shortTitle}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Hide speaker notes"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#57534E] transition-colors hover:bg-[#EBE6DF] hover:text-[#1C1917]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      <p className="mt-2.5 text-sm leading-relaxed text-[#292524]">{slide.speakerNotes}</p>
      <p className="mt-2.5 border-t border-[#1C1917]/10 pt-2.5 text-xs font-semibold text-[#14532D]">
        Audience Action Cue: <span className="font-medium text-[#44403C]">{slide.grassrootsAction}</span>
      </p>
    </aside>
  );
};
