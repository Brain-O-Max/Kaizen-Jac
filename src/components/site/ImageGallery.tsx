'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ImageGalleryProps {
  images: string[];
  alt: string;
  // Height classes for the image area, e.g. "h-72 sm:h-96".
  heightClass?: string;
  // Milliseconds between automatic slides; off when omitted. Pauses while the pointer is over the gallery.
  autoPlayMs?: number;
  // Small previews under the main image (for popups); otherwise dots are shown.
  thumbnails?: boolean;
}

// Image slideshow with arrows, dots or thumbnails, keyboard arrows and swipe. One image is shown without controls.
export default function ImageGallery({ images, alt, heightClass = 'h-64', autoPlayMs, thumbnails = false }: ImageGalleryProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = images.length;
  const current = Math.min(index, Math.max(count - 1, 0));

  const go = (next: number) => setIndex(((next % count) + count) % count);

  useEffect(() => {
    if (!autoPlayMs || paused || count < 2) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), autoPlayMs);
    return () => clearInterval(timer);
  }, [autoPlayMs, paused, count]);

  if (count === 0) return null;

  return (
    <div className="space-y-2">
      <div
        className={`relative overflow-hidden bg-slate-950 ${heightClass}`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(current + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') go(current - 1);
          if (e.key === 'ArrowRight') go(current + 1);
        }}
        tabIndex={count > 1 ? 0 : undefined}
        role={count > 1 ? 'region' : undefined}
        aria-roledescription={count > 1 ? 'carousel' : undefined}
        aria-label={count > 1 ? `${alt} photos` : undefined}
      >
        {images.map((src, i) => (
          <img
            key={`${src}-${i}`}
            src={src}
            alt={count > 1 ? `${alt} (${i + 1} of ${count})` : alt}
            loading={i === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${i === current ? 'opacity-100' : 'opacity-0'}`}
            aria-hidden={i !== current}
          />
        ))}

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(current - 1)}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-slate-950/70 hover:bg-slate-900 border border-slate-700 text-white"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => go(current + 1)}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-slate-950/70 hover:bg-slate-900 border border-slate-700 text-white"
              aria-label="Next photo"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            {!thumbnails && (
              <div className="absolute top-3 left-1/2 -translate-x-1/2 z-10 flex gap-1.5">
                {images.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => go(i)}
                    className={`h-1.5 rounded-full transition-all ${i === current ? 'w-5 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'}`}
                    aria-label={`Show photo ${i + 1}`}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {thumbnails && count > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              onClick={() => go(i)}
              className={`shrink-0 w-16 h-12 rounded-md overflow-hidden border-2 transition-colors ${i === current ? 'border-white' : 'border-transparent opacity-60 hover:opacity-100'}`}
              aria-label={`Show photo ${i + 1}`}
            >
              <img src={src} alt="" loading="lazy" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
