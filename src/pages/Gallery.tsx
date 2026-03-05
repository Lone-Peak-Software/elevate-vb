import { useState, useEffect } from 'react';
import { X, Download, ChevronLeft, ChevronRight, Image } from 'lucide-react';

const F = "'Barlow Condensed', sans-serif";

const BASE = 'https://elevate-vb.com/wp-content/gallery/january-joust-2026-8/';

const photos = [
  { src: `${BASE}IMG_1415.JPG`, alt: 'January Joust 2026 — Action shot 1' },
  { src: `${BASE}IMG_1423-2.JPG`, alt: 'January Joust 2026 — Action shot 2' },
  { src: `${BASE}IMG_1427.JPG`, alt: 'January Joust 2026 — Action shot 3' },
  { src: `${BASE}IMG_1429-2.JPG`, alt: 'January Joust 2026 — Action shot 4' },
  { src: `${BASE}IMG_1430-2.JPG`, alt: 'January Joust 2026 — Action shot 5' },
  { src: `${BASE}IMG_1431-2.JPG`, alt: 'January Joust 2026 — Action shot 6' },
  { src: `${BASE}IMG_1436.JPG`, alt: 'January Joust 2026 — Action shot 7' },
  { src: `${BASE}IMG_1443-2.JPG`, alt: 'January Joust 2026 — Action shot 8' },
  { src: `${BASE}IMG_1446.JPG`, alt: 'January Joust 2026 — Action shot 9' },
  { src: `${BASE}IMG_1447.JPG`, alt: 'January Joust 2026 — Action shot 10' },
  { src: `${BASE}IMG_1450.JPG`, alt: 'January Joust 2026 — Action shot 11' },
  { src: `${BASE}IMG_1453.JPG`, alt: 'January Joust 2026 — Action shot 12' },
  { src: `${BASE}IMG_1457-2.JPG`, alt: 'January Joust 2026 — Action shot 13' },
  { src: `${BASE}IMG_1459-2.JPG`, alt: 'January Joust 2026 — Action shot 14' },
  { src: `${BASE}IMG_1475.JPG`, alt: 'January Joust 2026 — Action shot 15' },
  { src: `${BASE}IMG_1477-2.JPG`, alt: 'January Joust 2026 — Action shot 16' },
  { src: `${BASE}IMG_1479.JPG`, alt: 'January Joust 2026 — Action shot 17' },
  { src: `${BASE}IMG_1485.JPG`, alt: 'January Joust 2026 — Action shot 18' },
  { src: `${BASE}IMG_1486.JPG`, alt: 'January Joust 2026 — Action shot 19' },
  { src: `${BASE}IMG_1492-2.JPG`, alt: 'January Joust 2026 — Action shot 20' },
  { src: `${BASE}IMG_1493.JPG`, alt: 'January Joust 2026 — Action shot 21' },
  { src: `${BASE}IMG_1496.JPG`, alt: 'January Joust 2026 — Action shot 22' },
  { src: `${BASE}IMG_1499.JPG`, alt: 'January Joust 2026 — Action shot 23' },
  { src: `${BASE}IMG_1511-2.JPG`, alt: 'January Joust 2026 — Action shot 24' },
  { src: `${BASE}IMG_1521.JPG`, alt: 'January Joust 2026 — Action shot 25' },
  { src: `${BASE}IMG_1527.JPG`, alt: 'January Joust 2026 — Action shot 26' },
  { src: `${BASE}IMG_1535.JPG`, alt: 'January Joust 2026 — Action shot 27' },
  { src: `${BASE}IMG_1541.JPG`, alt: 'January Joust 2026 — Action shot 28' },
  { src: `${BASE}IMG_1590.JPG`, alt: 'January Joust 2026 — Action shot 29' },
  { src: `${BASE}IMG_1591.JPG`, alt: 'January Joust 2026 — Action shot 30' },
  { src: `${BASE}January-Joust-Flyer-e1763840840827.png`, alt: 'January Joust 2026 — Event Flyer' },
];

type LightboxState = { open: boolean; index: number };

export default function Gallery() {
  const [lightbox, setLightbox] = useState<LightboxState>({ open: false, index: 0 });
  const [loaded, setLoaded] = useState<Record<number, boolean>>({});

  const openAt = (i: number) => setLightbox({ open: true, index: i });
  const close = () => setLightbox({ open: false, index: 0 });
  const prev = () => setLightbox((s) => ({ ...s, index: (s.index - 1 + photos.length) % photos.length }));
  const next = () => setLightbox((s) => ({ ...s, index: (s.index + 1) % photos.length }));

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!lightbox.open) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightbox.open]);

  // Prevent scroll when lightbox open
  useEffect(() => {
    document.body.style.overflow = lightbox.open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [lightbox.open]);

  return (
    <div className="bg-[#0d0618] pt-20">
      {/* Header */}
      <section className="py-16 bg-[#08030f] relative overflow-hidden">
        <div className="court-lines absolute inset-0 pointer-events-none opacity-30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-8 bg-[#16A34A]" />
            <span className="text-[#16A34A] text-xs font-bold tracking-[0.3em] uppercase" style={{ fontFamily: F }}>
              January Joust 2026
            </span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black uppercase leading-none" style={{ fontFamily: F }}>
            Photo <span className="text-[#7C3AED]">Gallery</span>
          </h1>
          <p className="text-gray-400 mt-3 text-sm">
            {photos.length} photos · Click any image to view full size · Use arrow keys to navigate
          </p>
        </div>
      </section>

      {/* Download instructions */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-4">
        <div className="border border-[#7C3AED]/20 bg-[#7C3AED]/5 px-5 py-4 text-sm text-gray-400">
          <span className="text-[#16A34A] font-bold mr-2" style={{ fontFamily: F }}>How to Download:</span>
          On mobile: tap to open, then press &amp; hold → select Download.
          On desktop: click to open, then right-click → Save Image.
        </div>
      </div>

      {/* Photo grid */}
      <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="columns-2 sm:columns-3 md:columns-4 gap-3 space-y-3">
          {photos.map((photo, i) => (
            <div
              key={i}
              className="break-inside-avoid relative group cursor-pointer overflow-hidden border border-transparent hover:border-[#7C3AED]/50 transition-all"
              onClick={() => openAt(i)}
            >
              <div className="relative bg-[#08030f]">
                {!loaded[i] && (
                  <div className="absolute inset-0 flex items-center justify-center bg-white/[0.02] min-h-[120px]">
                    <Image size={20} className="text-white/20" />
                  </div>
                )}
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className={`w-full object-cover transition-all duration-500 group-hover:scale-105 group-hover:opacity-90 ${loaded[i] ? 'opacity-100' : 'opacity-0'}`}
                  onLoad={() => setLoaded((l) => ({ ...l, [i]: true }))}
                />
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[#7C3AED]/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                <span className="text-white text-xs font-bold opacity-80" style={{ fontFamily: F }}>
                  {i + 1} / {photos.length}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox.open && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          onClick={close}
        >
          {/* Close */}
          <button
            className="absolute top-4 right-4 w-10 h-10 border border-white/20 flex items-center justify-center text-white hover:border-[#7C3AED] transition-colors z-10"
            onClick={close}
            aria-label="Close"
          >
            <X size={18} />
          </button>

          {/* Counter */}
          <div
            className="absolute top-4 left-4 text-white/50 text-sm font-bold z-10"
            style={{ fontFamily: F }}
          >
            {lightbox.index + 1} / {photos.length}
          </div>

          {/* Download */}
          <a
            href={photos[lightbox.index].src}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="absolute top-4 right-16 w-10 h-10 border border-white/20 flex items-center justify-center text-white hover:border-[#16A34A] hover:text-[#16A34A] transition-colors z-10"
            onClick={(e) => e.stopPropagation()}
            aria-label="Download"
          >
            <Download size={16} />
          </a>

          {/* Prev */}
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 border border-white/20 flex items-center justify-center text-white hover:border-[#7C3AED] transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous"
          >
            <ChevronLeft size={22} />
          </button>

          {/* Next */}
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 border border-white/20 flex items-center justify-center text-white hover:border-[#7C3AED] transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next"
          >
            <ChevronRight size={22} />
          </button>

          {/* Image */}
          <div
            className="max-w-5xl max-h-[85vh] px-16"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={photos[lightbox.index].src}
              alt={photos[lightbox.index].alt}
              className="max-w-full max-h-[85vh] object-contain"
            />
            <div className="text-center mt-3 text-white/40 text-xs" style={{ fontFamily: F }}>
              {photos[lightbox.index].alt}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
