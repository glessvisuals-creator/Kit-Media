import { ReactNode } from 'react';

interface SlideFrameProps {
  pageNumber: number;
  totalPages?: number;
  divisionLabel: string;
  theme?: 'ivory' | 'sand' | 'greige' | 'visuals';
  hideChrome?: boolean;
  children: ReactNode;
}

export function SlideFrame({
  pageNumber,
  totalPages = 15,
  divisionLabel,
  theme = 'ivory',
  hideChrome = false,
  children,
}: SlideFrameProps) {
  const themeClasses =
    theme === 'greige'
      ? 'bg-[#D8D2C7] text-[#292722]'
      : theme === 'sand'
        ? 'bg-[#CEC3B4] text-[#292722]'
        : theme === 'visuals'
          ? 'bg-[#E6DFD3] text-[#252525]'
          : 'bg-[#F3F0EA] text-[#252525]';

  const mutedText =
    theme === 'greige'
      ? 'text-[#5C574F]'
      : theme === 'sand'
        ? 'text-[#57524A]'
        : theme === 'visuals'
          ? 'text-[#66625B]'
          : 'text-[#888780]';

  const hairlineBorder =
    theme === 'greige' || theme === 'sand'
      ? 'border-[#292722]/15'
      : theme === 'visuals'
        ? 'border-[#252525]/14'
        : 'border-[#B7B5AE]/50';

  const formattedNum = String(pageNumber).padStart(2, '0');
  const formattedTotal = String(totalPages).padStart(2, '0');

  return (
    <article
      className={`print-slide relative w-full aspect-[16/9] overflow-hidden shadow-[0_24px_60px_rgba(37,37,37,0.08)] flex flex-col justify-between ${themeClasses}`}
    >
      {!hideChrome && (
        <header
          className={`px-10 md:px-14 pt-6 pb-3 flex items-center justify-between border-b ${hairlineBorder} text-[11px] uppercase tracking-[0.2em] ${mutedText}`}
        >
          <span className="font-medium tracking-[0.24em]">GL.ESS</span>
          <span>{divisionLabel}</span>
          <span className="tabular-nums">
            {formattedNum} / {formattedTotal}
          </span>
        </header>
      )}

      <div className="flex-1 min-h-0 flex flex-col">{children}</div>

      {!hideChrome && (
        <footer
          className={`px-10 md:px-14 py-3.5 border-t ${hairlineBorder} flex items-center justify-between text-[10px] uppercase tracking-[0.18em] ${mutedText}`}
        >
          <span>Creative Studio &amp; Digital Solutions</span>
          <span>Belgium</span>
        </footer>
      )}
    </article>
  );
}
