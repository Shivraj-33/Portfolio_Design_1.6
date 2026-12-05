import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { academicEvents, type AcademicEventItem, type EventCategory } from '../data/events';
import { EditorialImage } from './EditorialImage';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

interface EventGalleryProps {
  showFilters?: boolean;
}

const categories: EventCategory[] = [
  'All',
  'Conferences',
  'Seminars & FDPs',
  'Publications',
  'Institutional Events',
];

export function EventGallery({ showFilters = true }: EventGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useBodyScrollLock(lightboxIndex !== null);

  const visibleEvents =
    selectedCategory === 'All'
      ? academicEvents
      : academicEvents.filter((item) => item.category === selectedCategory);

  const activeItem: AcademicEventItem | null =
    lightboxIndex !== null ? visibleEvents[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleEvents.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleEvents.length) % visibleEvents.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visibleEvents.length]);

  return (
    <div>
      {showFilters && (
        <div
          role="tablist"
          aria-label="Filter academic gallery by activity category"
          className="mb-8 flex flex-wrap items-center gap-1 bg-[#E6ECF2] p-1 w-fit"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`relative px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'text-[#F4F6F9]' : 'text-[#556272] hover:text-[#12263F]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="gallery-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#12263F]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {visibleEvents.map((item, idx) => (
          <motion.figure
            key={item.id}
            initial={{ opacity: 0.4, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: Math.min(idx, 4) * 0.035, ease: [0.16, 1, 0.3, 1] }}
            className="group border border-[#12263F]/12 bg-white p-4 sm:p-5 transition-colors duration-200 hover:border-[#B86B43]/45"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12263F]"
              aria-label={`Inspect ${item.title} in lightbox`}
            >
              <div className="overflow-hidden">
                <EditorialImage
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  aspectClass="aspect-[4/3]"
                  parallax={false}
                  imgClassName="group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-4">
                <p className="text-xs font-mono text-[#98522E] tabular-nums">
                  {item.category} <span aria-hidden="true">·</span> {item.dateLabel}
                </p>
                <h3 className="mt-1.5 font-serif text-xl sm:text-2xl font-semibold text-[#12263F] group-hover:text-[#98522E] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#556272]">
                  {item.description}
                </p>
                <p className="mt-3 font-serif text-xs italic text-[#556272]/90">
                  {item.caption}
                </p>
              </figcaption>
            </button>
          </motion.figure>
        ))}
      </div>

      {/* Keyboard-Accessible Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-[#0B1829]/85 backdrop-blur-xs"
              onClick={() => setLightboxIndex(null)}
            />
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.985 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-4xl border border-[#B86B43]/40 bg-[#F4F6F9] p-4 sm:p-6 shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-mono text-[#98522E]">
                    {activeItem.category} · {activeItem.location}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#12263F]">
                    {activeItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="flex h-10 w-10 items-center justify-center border border-[#12263F]/20 text-[#12263F] hover:bg-[#E6ECF2] transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.18 }}
                >
                  <EditorialImage
                    src={activeItem.imageUrl}
                    alt={activeItem.imageAlt}
                    aspectClass="aspect-[16/10]"
                    parallax={false}
                  />
                </motion.div>
              </AnimatePresence>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-[#556272] max-w-xl">{activeItem.description}</p>
                {visibleEvents.length > 1 && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((prev) =>
                          prev === null
                            ? 0
                            : (prev - 1 + visibleEvents.length) % visibleEvents.length
                        )
                      }
                      aria-label="Previous plate"
                      className="flex h-10 w-10 items-center justify-center border border-[#12263F]/25 text-[#12263F] hover:bg-white transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((prev) =>
                          prev === null ? 0 : (prev + 1) % visibleEvents.length
                        )
                      }
                      aria-label="Next plate"
                      className="flex h-10 w-10 items-center justify-center border border-[#12263F]/25 text-[#12263F] hover:bg-white transition-colors cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
