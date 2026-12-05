import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  caption?: string;
  darkSurface?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  caption,
  darkSurface = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`relative overflow-hidden ${className}`}>
      {!hasError && src ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover block ${imgClassName}`}
        />
      ) : (
        <div
          className={`w-full h-full flex flex-col items-center justify-center p-6 text-center border ${
            darkSurface
              ? 'bg-[#2E2E2E] border-[#B7B5AE]/20 text-[#D8CFC2]'
              : 'bg-[#D8CFC2]/40 border-[#B7B5AE]/40 text-[#252525]'
          }`}
        >
          <span className="font-serif text-lg italic tracking-wide opacity-80">
            GL.ESS Editorial Frame
          </span>
          <span className="mt-1 text-xs uppercase tracking-[0.18em] opacity-60">
            {alt}
          </span>
        </div>
      )}
      {caption && (
        <figcaption
          className={`mt-2 text-[11px] tracking-[0.06em] ${
            darkSurface ? 'text-[#B7B5AE]' : 'text-[#888780]'
          }`}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
