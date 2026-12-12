import React from 'react';
import { X } from 'lucide-react';

interface LightboxModalProps {
  src: string | null;
  caption: string;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ src, caption, onClose }) => {
  if (!src) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Expanded photograph view"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1C1917]/85 p-4 backdrop-blur-md sm:p-8"
    >
      <div className="relative flex max-h-[90vh] max-w-6xl flex-col items-center gap-4">
        <img
          src={src}
          alt={caption || 'Expanded presentation photograph'}
          referrerPolicy="no-referrer"
          className="max-h-[76vh] w-auto max-w-full rounded-xl border border-white/15 object-contain shadow-2xl"
        />
        <div className="flex flex-wrap items-center justify-center gap-4">
          {caption && <p className="text-center text-sm font-medium text-[#FBF9F5]">{caption}</p>}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close expanded photograph"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#F5D042] px-4 py-2 text-xs font-bold text-[#14532D] transition-colors hover:bg-[#FDE047] whitespace-nowrap shrink-0"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Close (Esc)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
