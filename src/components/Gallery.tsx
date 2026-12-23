import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react';
import { GALLERY_PHOTOS, type GalleryPhoto } from '../data/wedding';

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  const activePhoto: GalleryPhoto | null =
    activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  return (
    <section id="moments" className="py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B68A3E]/35 bg-[#FFFDF9] px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] text-[#8C6223] font-semibold">
            <Sparkles className="w-3 h-3" />
            Moments &amp; Portraits
          </span>
          <h2 className="mt-3 font-serif-display text-3xl sm:text-4xl font-semibold text-[#261C1A]">
            Captured Memories
          </h2>
          <p className="mt-2 text-sm text-[#6E574E]">
            Swipe on mobile or tap any portrait to view full screen.
          </p>
        </div>

        {/* Mobile Horizontal Snap Carousel + Desktop Centered Responsive Grid */}
        <div className="flex md:flex-wrap md:justify-center gap-4 sm:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-2 md:pb-0 no-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
          {GALLERY_PHOTOS.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group relative shrink-0 w-[76vw] sm:w-[48vw] md:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.95rem)] snap-center text-left rounded-3xl overflow-hidden card-editorial transition-transform duration-300 hover:-translate-y-1 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#B68A3E]"
            >
              <div
                className={`aspect-[3/4] w-full overflow-hidden ${
                  photo.objectFit === 'contain' ? 'bg-[#F7EFE2]' : 'bg-[#EDE3D2]'
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: photo.objectPosition || 'center center' }}
                  className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.04] ${
                    photo.objectFit === 'contain' ? 'object-contain p-2 pb-16' : 'object-cover'
                  }`}
                />
              </div>

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1B1210]/90 via-[#1B1210]/45 to-transparent p-4 pt-12">
                <span className="inline-block rounded-full bg-[#FAF6EE]/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5C1620]">
                  {photo.tag}
                </span>
                <h3 className="mt-1.5 font-serif-display text-xl font-semibold text-white leading-snug">
                  {photo.title}
                </h3>
                <p className="mt-0.5 text-xs text-[#F3E9D8]/85 line-clamp-2">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-lg w-full rounded-3xl overflow-hidden bg-[#1D1514] border border-[#B68A3E]/30 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close photo"
              className="absolute top-3 right-3 z-10 rounded-full bg-black/60 p-2 text-white hover:bg-black/80 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[3/4] max-h-[72vh] w-full bg-black flex items-center justify-center">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="h-full w-full object-contain"
              />
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === null
                      ? 0
                      : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                  )
                }
                className="absolute left-2.5 top-1/2 -translate-y-1/2 rounded-full bg-black/55 p-2 text-white hover:bg-black/80 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === null ? 0 : (prev + 1) % GALLERY_PHOTOS.length
                  )
                }
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full bg-black/55 p-2 text-white hover:bg-black/80 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-5 bg-[#231917] text-[#FAF6EE]">
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#D9B56F] font-semibold">
                {activePhoto.tag}
              </span>
              <h3 className="font-serif-display text-2xl font-semibold mt-0.5">
                {activePhoto.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#E7DDD0]/85 mt-1">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
