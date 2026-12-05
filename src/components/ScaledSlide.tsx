import { ReactNode, useEffect, useRef, useState } from 'react';

interface ScaledSlideProps {
  children: ReactNode;
  maxWidth?: number;
}

const BASE_WIDTH = 1200;
const BASE_HEIGHT = 675;

export function ScaledSlide({ children, maxWidth = BASE_WIDTH }: ScaledSlideProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const available = el.clientWidth;
      if (available > 0) {
        setScale(Math.min(maxWidth / BASE_WIDTH, available / BASE_WIDTH));
      }
    };

    updateScale();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateScale);
      observer.observe(el);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [maxWidth]);

  return (
    <div
      ref={containerRef}
      className="w-full mx-auto relative print:w-full print:h-auto"
      style={{
        maxWidth: `${maxWidth}px`,
        height: `${Math.round(BASE_HEIGHT * scale)}px`,
      }}
    >
      <div
        className="origin-top-left print:transform-none print:w-full print:h-full"
        style={{
          width: `${BASE_WIDTH}px`,
          height: `${BASE_HEIGHT}px`,
          transform: `scale(${scale})`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
