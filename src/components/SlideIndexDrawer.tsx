import { X } from 'lucide-react';
import { SLIDES } from '../data/presentationData';

interface SlideIndexDrawerProps {
  isOpen: boolean;
  currentSlide: number;
  onSelectSlide: (slideNumber: number) => void;
  onClose: () => void;
}

export function SlideIndexDrawer({
  isOpen,
  currentSlide,
  onSelectSlide,
  onClose,
}: SlideIndexDrawerProps) {
  if (!isOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-start bg-[#252525]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="index-drawer-title"
    >
      <div className="w-full max-w-md bg-[#F3F0EA] text-[#252525] h-full flex flex-col border-r border-[#B7B5AE] shadow-2xl">
        <div className="px-7 py-5 border-b border-[#B7B5AE]/60 flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#888780]">
              Table of Contents
            </p>
            <h2 id="index-drawer-title" className="font-serif text-2xl">
              Presentation Index
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close slide index"
            className="p-2 text-[#252525] hover:bg-[#D8CFC2]/50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav
          className="flex-1 overflow-y-auto px-7 py-4 divide-y divide-[#B7B5AE]/40"
          aria-label="Slide directory"
        >
          {SLIDES.map((slide) => {
            const isActive = slide.number === currentSlide;
            return (
              <button
                key={slide.number}
                type="button"
                onClick={() => {
                  onSelectSlide(slide.number);
                  onClose();
                }}
                className={`w-full py-3.5 text-left flex items-baseline justify-between gap-4 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#252525] font-medium'
                    : 'text-[#252525]/75 hover:text-[#252525]'
                }`}
              >
                <div className="flex items-baseline gap-4 min-w-0">
                  <span className="text-xs tabular-nums text-[#888780] w-6 shrink-0">
                    {String(slide.number).padStart(2, '0')}
                  </span>
                  <span className="font-serif text-xl truncate">
                    {slide.title}
                  </span>
                </div>
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#888780] shrink-0">
                  {slide.division}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
