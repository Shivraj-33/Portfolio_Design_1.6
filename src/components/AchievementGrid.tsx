import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, Check, ChevronLeft, ChevronRight, Copy, Eye, X } from 'lucide-react';
import { achievementsList, type AchievementItem } from '../data/achievements';
import { profileData } from '../data/profile';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';
import {
  DURATION,
  EASE_EDITORIAL,
  VIEWPORT_ONCE,
  lineDrawX,
  modalBackdrop,
  modalPanel,
} from '../motion/presets';

interface AchievementGridProps {
  limit?: number;
}

const certificatePlateVariants = {
  enter: (direction: 1 | -1) => ({
    opacity: 0,
    x: direction * 18,
  }),
  center: {
    opacity: 1,
    x: 0,
    transition: { duration: DURATION.fast, ease: EASE_EDITORIAL },
  },
  exit: (direction: 1 | -1) => ({
    opacity: 0,
    x: direction * -18,
    transition: { duration: DURATION.micro, ease: EASE_EDITORIAL },
  }),
};

export function AchievementGrid({ limit }: AchievementGridProps) {
  const items = limit ? achievementsList.slice(0, limit) : achievementsList;
  const [featured, ...rest] = items;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [navDirection, setNavDirection] = useState<1 | -1>(1);
  const [copiedCode, setCopiedCode] = useState(false);
  const lightboxRef = useRef<HTMLDivElement>(null);

  useBodyScrollLock(activeIndex !== null);
  useModalFocusTrap(activeIndex !== null, lightboxRef);

  const activeItem: AchievementItem | null =
    activeIndex !== null ? achievementsList[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setNavDirection(1);
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % achievementsList.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setNavDirection(-1);
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + achievementsList.length) % achievementsList.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex]);

  const openCertificateById = (id: string) => {
    const idx = achievementsList.findIndex((item) => item.id === id);
    if (idx !== -1) {
      setCopiedCode(false);
      setNavDirection(1);
      setActiveIndex(idx);
    }
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(false);
    }
  };

  if (!featured) return null;

  return (
    <div className="space-y-6">
      {/* Asymmetric Featured Distinction Spotlight */}
      <motion.article
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE.default}
        transition={{ duration: DURATION.base, ease: EASE_EDITORIAL }}
        className="group relative grid grid-cols-1 gap-6 border border-[#12263F]/15 bg-white p-7 sm:p-9 lg:grid-cols-12 lg:items-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B86B43]/55 hover:shadow-sm"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 top-0 h-[2px] origin-left scale-x-0 bg-[#B86B43] transition-transform duration-300 ease-out group-hover:scale-x-100"
        />
        <div className="lg:col-span-4">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#98522E] tabular-nums">
            Lead Distinction · {featured.year}
          </p>
          <p className="mt-2 text-xs font-medium uppercase tracking-wider text-[#556272]">
            {featured.institution}
          </p>
          <p className="mt-3 font-mono text-[11px] text-[#556272] tabular-nums">
            Ref: {featured.certificateCode}
          </p>
        </div>
        <div className="lg:col-span-8 lg:border-l lg:border-[#12263F]/12 lg:pl-8">
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#12263F] leading-snug group-hover:text-[#98522E] transition-colors duration-200">
            {featured.title}
          </h3>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#556272]">
            {featured.description}
          </p>
          <div className="mt-5">
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => openCertificateById(featured.id)}
              className="inline-flex items-center gap-2 border border-[#12263F] px-4 py-2 text-xs font-medium text-[#12263F] hover:bg-[#12263F] hover:text-[#F4F6F9] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Certificate Plate</span>
            </motion.button>
          </div>
        </div>
      </motion.article>

      {/* Secondary Honor Roll */}
      {rest.length > 0 && (
        <div className="grid grid-cols-1 divide-y divide-[#12263F]/12 border border-[#12263F]/12 bg-[#FAFBFD] md:grid-cols-2 md:divide-y-0 md:divide-x">
          {rest.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE.default}
              transition={{
                duration: DURATION.base,
                delay: idx * 0.04,
                ease: EASE_EDITORIAL,
              }}
              className={`group relative flex flex-col justify-between p-6 sm:p-7 transition-colors duration-200 hover:bg-white ${
                idx >= 2 ? 'md:border-t md:border-[#12263F]/12' : ''
              }`}
            >
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 top-0 h-[2px] origin-left scale-x-0 bg-[#B86B43] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
              />
              <div>
                <p className="text-xs font-mono text-[#98522E] tabular-nums">
                  {item.category} <span aria-hidden="true">·</span> {item.year}
                </p>
                <h4 className="mt-2 font-serif text-xl sm:text-2xl font-semibold text-[#12263F] leading-snug group-hover:text-[#98522E] transition-colors duration-200">
                  {item.title}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#556272]">
                  {item.description}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#12263F]/10 pt-4">
                <p className="text-xs font-medium text-[#1A202C]/80">{item.institution}</p>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => openCertificateById(item.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#98522E] hover:text-[#12263F] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Inspect Certificate</span>
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      {/* Certificate & Award Document Lightbox Viewer */}
      <AnimatePresence>
        {activeItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-lightbox-title"
          >
            <motion.div
              variants={modalBackdrop}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-0 bg-[#0B1829]/80 backdrop-blur-[2px]"
              onClick={() => setActiveIndex(null)}
            />

            <motion.div
              ref={lightboxRef}
              tabIndex={-1}
              variants={modalPanel}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative z-10 w-full max-w-3xl border border-[#B86B43]/50 bg-[#F4F6F9] p-4 sm:p-7 shadow-2xl max-h-[92vh] overflow-y-auto focus:outline-none"
            >
              {/* Lightbox Toolbar */}
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#98522E] tabular-nums">
                    Archival Credential {(activeIndex ?? 0) + 1} of {achievementsList.length}{' '}
                    · {activeItem.certificateCode}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleCopyCode(activeItem.certificateCode)}
                    className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      copiedCode
                        ? 'border-[#98522E] bg-[#98522E]/10 text-[#98522E]'
                        : 'border-[#12263F]/25 bg-white text-[#12263F] hover:bg-[#E6ECF2]'
                    }`}
                  >
                    {copiedCode ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#98522E]" />
                        <span>Copied ID</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Ref ID</span>
                      </>
                    )}
                  </motion.button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    aria-label="Close certificate viewer"
                    className="flex h-9 w-9 items-center justify-center border border-[#12263F]/25 bg-white text-[#12263F] hover:bg-[#E6ECF2] cursor-pointer transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Archival Document Plate */}
              <div className="overflow-hidden">
                <AnimatePresence mode="wait" custom={navDirection}>
                  <motion.div
                    key={activeItem.id}
                    custom={navDirection}
                    variants={certificatePlateVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="relative border-2 border-[#12263F]/25 bg-white p-6 sm:p-10 text-[#1A202C]"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3 border border-[#B86B43]/55"
                    />

                    <div className="relative z-10 flex flex-col items-center text-center">
                      <div className="flex h-14 w-14 items-center justify-center border border-[#D68D66] bg-[#12263F] text-[#D68D66]">
                        <Award className="h-7 w-7" strokeWidth={1.5} aria-hidden="true" />
                      </div>

                      <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#98522E]">
                        {activeItem.sealLabel}
                      </p>

                      <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#556272]">
                        {activeItem.institution} · {activeItem.conferralLocation}
                      </p>

                      <h3
                        id="certificate-lightbox-title"
                        className="mt-5 font-serif text-2xl sm:text-3xl font-semibold text-[#12263F] max-w-xl leading-snug"
                      >
                        {activeItem.title}
                      </h3>

                      <motion.div
                        aria-hidden="true"
                        variants={lineDrawX}
                        initial="hidden"
                        animate="visible"
                        custom={0.05}
                        className="my-5 h-px w-20 bg-[#B86B43]/75"
                      />

                      <p className="text-xs uppercase tracking-[0.16em] text-[#556272]">
                        Presented To
                      </p>
                      <p className="mt-1 font-serif text-2xl sm:text-[1.7rem] italic text-[#98522E]">
                        {profileData.fullName}
                      </p>

                      <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#1A202C]/90">
                        {activeItem.citationText}
                      </p>

                      <div className="mt-8 grid w-full max-w-lg grid-cols-1 gap-4 border-t border-[#12263F]/15 pt-5 text-xs sm:grid-cols-3">
                        <div>
                          <p className="uppercase tracking-wider text-[#556272]">Category</p>
                          <p className="mt-1 font-medium text-[#12263F]">
                            {activeItem.category}
                          </p>
                        </div>
                        <div>
                          <p className="uppercase tracking-wider text-[#556272]">
                            Year / Tenure
                          </p>
                          <p className="mt-1 font-mono text-[#98522E] tabular-nums">
                            {activeItem.year}
                          </p>
                        </div>
                        <div>
                          <p className="uppercase tracking-wider text-[#556272]">Registry Code</p>
                          <p className="mt-1 font-mono text-[#12263F] tabular-nums">
                            {activeItem.certificateCode}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Lightbox Footer Controls */}
              <div className="mt-4 flex items-center justify-between">
                <p className="text-xs text-[#556272]">
                  Use arrow keys or buttons to browse credentials
                </p>
                <div className="flex items-center gap-2">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      setNavDirection(-1);
                      setActiveIndex((prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + achievementsList.length) % achievementsList.length
                      );
                    }}
                    aria-label="Previous certificate"
                    className="inline-flex h-9 items-center gap-1 border border-[#12263F]/25 bg-white px-3 text-xs font-medium text-[#12263F] hover:bg-[#E6ECF2] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Prev</span>
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      setNavDirection(1);
                      setActiveIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % achievementsList.length
                      );
                    }}
                    aria-label="Next certificate"
                    className="inline-flex h-9 items-center gap-1 border border-[#12263F]/25 bg-white px-3 text-xs font-medium text-[#12263F] hover:bg-[#E6ECF2] transition-colors cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
