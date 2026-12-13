import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../context/AppContext';

const GALLERY_CATEGORIES = [
  'All',
  'Farm and agriculture',
  'Mango garden',
  'Accommodation',
  'Camping',
  'Water reservoirs',
  'Dairy farm',
  'Food',
  'Organic spices',
  'Musical evenings',
  'Weddings',
  'Gardens',
];

export function GalleryPage() {
  const { catalog } = useApp();
  const [selectedCat, setSelectedCat] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const items =
    selectedCat === 'All'
      ? catalog.gallery
      : catalog.gallery.filter((g) => g.category === selectedCat);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
        setZoomed(false);
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % items.length));
        setZoomed(false);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
        setZoomed(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, items.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || lightboxIdx === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) {
        setLightboxIdx((lightboxIdx + 1) % items.length);
      } else {
        setLightboxIdx((lightboxIdx - 1 + items.length) % items.length);
      }
      setZoomed(false);
    }
    touchStartX.current = null;
  };

  const activePhoto = lightboxIdx !== null ? items[lightboxIdx] : null;

  return (
    <div className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="pb-10 border-b border-[#183D2B]/12 dark:border-[#F7F2E8]/12">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#789461] dark:text-[#D4AF67]">
          Life at JAYGIT · Illustrative Demo Photography
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-6xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
          Moments Across Fields, Orchards & Evenings
        </h1>
        <p className="mt-3 text-base text-[#252B25]/75 dark:text-[#F4EDE0]/75 max-w-2xl">
          Browse our countryside visual story by category. Tap any photograph to open the full-screen lightbox with zoom and swipe controls.
        </p>

        {/* Category Filters */}
        <div className="mt-7 flex flex-wrap gap-1.5" role="group" aria-label="Filter gallery photos by category">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCat(cat);
                setLightboxIdx(null);
              }}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                selectedCat === cat
                  ? 'bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B]'
                  : 'bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12 hover:border-[#789461]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Masonry-Style Columns Grid */}
      {items.length === 0 ? (
        <p className="mt-12 text-center text-sm text-[#252B25]/70 dark:text-[#F4EDE0]/70">
          No photographs found in this category yet.
        </p>
      ) : (
        <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {items.map((item, idx) => (
            <figure
              key={item.id}
              className="break-inside-avoid rounded-2xl overflow-hidden bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12 group"
            >
              <button
                type="button"
                onClick={() => {
                  setLightboxIdx(idx);
                  setZoomed(false);
                }}
                aria-label={`Open full-screen photo: ${item.title}`}
                className="block w-full text-left focus-visible:outline-2 focus-visible:outline-[#D4AF67]"
              >
                <div
                  className={`overflow-hidden ${
                    item.aspect === 'portrait'
                      ? 'aspect-[4/5]'
                      : item.aspect === 'square'
                        ? 'aspect-square'
                        : 'aspect-[16/10]'
                  }`}
                >
                  <SafeImage
                    src={item.image_url}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <figcaption className="p-4">
                  <p className="text-xs text-[#789461] dark:text-[#D4AF67]">{item.category}</p>
                  <p className="mt-1 font-display text-xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-[#252B25]/70 dark:text-[#F4EDE0]/70">{item.caption}</p>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      )}

      {/* Full-Screen Lightbox */}
      {activePhoto && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[90] bg-black/92 text-[#F7F2E8] flex flex-col justify-between p-4 sm:p-6"
        >
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs text-[#D4AF67]">
              {lightboxIdx + 1} / {items.length} · {activePhoto.category}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label={zoomed ? 'Zoom out image' : 'Zoom in image'}
                onClick={() => setZoomed((z) => !z)}
                className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center hover:border-[#D4AF67]"
              >
                {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
              </button>
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => {
                  setLightboxIdx(null);
                  setZoomed(false);
                }}
                className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center hover:border-[#D4AF67]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="relative flex-1 flex items-center justify-center overflow-hidden my-4">
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => {
                setLightboxIdx((lightboxIdx - 1 + items.length) % items.length);
                setZoomed(false);
              }}
              className="absolute left-2 sm:left-4 z-10 w-11 h-11 rounded-full bg-black/50 border border-white/25 flex items-center justify-center hover:border-[#D4AF67]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="max-w-5xl max-h-[72vh] overflow-auto rounded-xl">
              <SafeImage
                src={activePhoto.image_url}
                alt={activePhoto.title}
                loading="eager"
                className={`max-h-[70vh] w-auto object-contain transition-transform duration-300 ${
                  zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                }`}
              />
            </div>

            <button
              type="button"
              aria-label="Next photo"
              onClick={() => {
                setLightboxIdx((lightboxIdx + 1) % items.length);
                setZoomed(false);
              }}
              className="absolute right-2 sm:right-4 z-10 w-11 h-11 rounded-full bg-black/50 border border-white/25 flex items-center justify-center hover:border-[#D4AF67]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-2xl font-semibold">{activePhoto.title}</h2>
            <p className="mt-1 text-xs sm:text-sm text-[#F7F2E8]/75">{activePhoto.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
