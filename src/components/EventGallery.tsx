import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { academicEvents, type AcademicEventItem, type EventCategory } from '../data/events';
import { EditorialImage } from './EditorialImage';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';
import {
  DURATION,
  EASE_EDITORIAL,
  SPRING,
  modalBackdrop,
  modalPanel,
} from '../motion/presets';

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

const plateSlideVariants = {
  enter: (direction: 1 | -1) => ({
    opacity: 0.35,
    x: direction * 20,
  }),
  center: {
    opacity: 1,
    x: 0,
    transition: { duration: DURATION.fast, ease: EASE_EDITORIAL },
  },
  exit: (direction: 1 | -1) => ({
    opacity: 0.35,
    x: direction * -20,
    transition: { duration: DURATION.micro, ease: EASE_EDITORIAL },
  }),
};

export function EventGallery({ showFilters = true }: EventGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [navDirection, setNavDirection] = useState<1 | -1>(1);
  const lightboxRef = useRef<HTMLDivElement>(null);

  useBodyScrollLock(lightboxIndex !== null);
  useModalFocusTrap(lightboxIndex !== null, lightboxRef);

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
        setNavDirection(1);
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleEvents.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setNavDirection(-1);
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
                    transition={SPRING.tab}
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
            initial={{ opacity: 0.45, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: DURATION.fast,
              delay: Math.min(idx, 4) * 0.035,
              ease: EASE_EDITORIAL,
            }}
            className="group border border-[#12263F]/12 bg-white p-4 sm:p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B86B43]/50 hover:shadow-sm"
          >
            <button
              type="button"
              onClick={() => {
                setNavDirection(1);
                setLightboxIndex(idx);
              }}
              className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12263F]"
              aria-label={`Inspect ${item.title} in lightbox`}
            >
              <div className="relative overflow-hidden">
                <EditorialImage
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  aspectClass="aspect-[4/3]"
                  parallax={false}
                  imgClassName="group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-1.5 items-center justify-between bg-gradient-to-t from-[#0B1829]/80 via-[#0B1829]/45 to-transparent px-4 py-3 opacity-0 backdrop-blur-[1px] transition-all duration-250 ease-out group-hover:translate-y-0 group-hover:opacity-100"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F4F6F9]">
                    Inspect Plate · 0{idx + 1}
                  </span>
                  <Maximize2 className="h-3.5 w-3.5 text-[#D68D66]" />
                </div>
              </div>
              <figcaption className="mt-4">
                <p className="text-xs font-mono text-[#98522E] tabular-nums">
                  {item.category} <span aria-hidden="true">·</span> {item.dateLabel}
                </p>
                <h3 className="mt-1.5 font-serif text-xl sm:text-2xl font-semibold text-[#12263F] group-hover:text-[#98522E] transition-colors duration-200">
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
              variants={modalBackdrop}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-0 bg-[#0B1829]/85 backdrop-blur-xs"
              onClick={() => setLightboxIndex(null)}
            />
            <motion.div
              ref={lightboxRef}
              tabIndex={-1}
              variants={modalPanel}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative z-10 w-full max-w-4xl border border-[#B86B43]/40 bg-[#F4F6F9] p-4 sm:p-6 shadow-2xl focus:outline-none"
            >
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-[#98522E] tabular-nums">
                    {activeItem.category} · {activeItem.location} · Plate{' '}
                    {(lightboxIndex ?? 0) + 1}/{visibleEvents.length}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#12263F]">
                    {activeItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#12263F]/20 text-[#12263F] hover:bg-[#E6ECF2] transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="overflow-hidden">
                <AnimatePresence mode="wait" custom={navDirection}>
                  <motion.div
                    key={activeItem.id}
                    custom={navDirection}
                    variants={plateSlideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                  >
                    <EditorialImage
                      src={activeItem.imageUrl}
                      alt={activeItem.imageAlt}
                      aspectClass="aspect-[16/10]"
                      parallax={false}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-[#556272] max-w-xl">{activeItem.description}</p>
                {visibleEvents.length > 1 && (
                  <div className="flex items-center gap-2 shrink-0">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      onClick={() => {
                        setNavDirection(-1);
                        setLightboxIndex((prev) =>
                          prev === null
                            ? 0
                            : (prev - 1 + visibleEvents.length) % visibleEvents.length
                        );
                      }}
                      aria-label="Previous plate"
                      className="flex h-10 w-10 items-center justify-center border border-[#12263F]/25 text-[#12263F] hover:bg-white transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </motion.button>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      onClick={() => {
                        setNavDirection(1);
                        setLightboxIndex((prev) =>
                          prev === null ? 0 : (prev + 1) % visibleEvents.length
                        );
                      }}
                      aria-label="Next plate"
                      className="flex h-10 w-10 items-center justify-center border border-[#12263F]/25 text-[#12263F] hover:bg-white transition-colors cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </motion.button>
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
