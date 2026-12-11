import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, FileText } from 'lucide-react';
import { profileData } from '../data/profile';
import { PortraitFrame } from './PortraitFrame';
import { useCvModal } from './CvPreviewModal';
import { useIsMobileViewport } from '../hooks/useIsMobileViewport';
import { DURATION, EASE_EDITORIAL, lineDrawX, lineDrawY, textMaskLine } from '../motion/presets';

export function HeroSection() {
  const { openCvModal } = useCvModal();
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const isMobile = useIsMobileViewport();
  const disableParallax = Boolean(prefersReduced || isMobile);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const backdropY = useTransform(scrollYProgress, [0, 1], [0, disableParallax ? 0 : -22]);
  const copperFrameY = useTransform(scrollYProgress, [0, 1], [0, disableParallax ? 0 : 18]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, disableParallax ? 0 : 30]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, disableParallax ? 0 : 20]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-x-clip border-b border-[#12263F]/15 bg-[#F4F6F9]"
    >
      {/* Subtle editorial ambient light wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_26%,rgba(184,107,67,0.07),transparent_52%)]"
      />

      {/* Subtle architectural broadsheet grid hairlines with mount draw & desktop depth */}
      <motion.div
        aria-hidden="true"
        style={{ y: gridY }}
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12"
      >
        <div className="relative grid h-full grid-cols-12">
          <motion.div
            variants={lineDrawY}
            initial={prefersReduced ? 'visible' : 'hidden'}
            animate="visible"
            custom={0.1}
            className="col-span-3 origin-top border-r border-[#12263F]/[0.055]"
          />
          <motion.div
            variants={lineDrawY}
            initial={prefersReduced ? 'visible' : 'hidden'}
            animate="visible"
            custom={0.2}
            className="col-span-4 origin-top border-r border-[#12263F]/[0.055]"
          />
          <div className="col-span-5" />
          <motion.div
            variants={lineDrawX}
            initial={prefersReduced ? 'visible' : 'hidden'}
            animate="visible"
            custom={0.22}
            className="absolute left-0 right-0 top-[24%] hidden h-px origin-left bg-[#12263F]/[0.04] lg:block"
          />
        </div>
      </motion.div>

      <div className="relative mx-auto max-w-[1320px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: DURATION.base, ease: EASE_EDITORIAL }}
              className="flex items-center gap-3"
            >
              <motion.span
                variants={lineDrawX}
                initial={prefersReduced ? 'visible' : 'hidden'}
                animate="visible"
                custom={0.04}
                className="h-px w-8 origin-left bg-[#B86B43]"
                aria-hidden="true"
              />
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#98522E]">
                {profileData.kicker}
              </p>
            </motion.div>

            <h1 className="mt-5 font-serif text-4xl font-semibold tracking-tight text-[#12263F] sm:text-5xl lg:text-[3.75rem] leading-[1.04]">
              <span className="block overflow-hidden py-0.5">
                <motion.span
                  variants={textMaskLine}
                  initial={prefersReduced ? 'visible' : 'hidden'}
                  animate="visible"
                  custom={0.08}
                  className="block"
                >
                  {profileData.fullName}
                </motion.span>
              </span>
            </h1>

            <div className="mt-5">
              <motion.div
                variants={lineDrawX}
                initial={prefersReduced ? 'visible' : 'hidden'}
                animate="visible"
                custom={0.14}
                className="h-px w-full origin-left bg-[#12263F]/15"
                aria-hidden="true"
              />
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: DURATION.base, delay: 0.16, ease: EASE_EDITORIAL }}
                className="space-y-1.5 pt-5"
              >
                <p className="text-base sm:text-lg font-medium text-[#1D3554]">
                  {profileData.primaryDesignation}
                </p>
                <p className="text-sm text-[#556272]">
                  {profileData.primaryInstitution} · {profileData.institutionLocation}
                </p>
                <p className="text-sm text-[#556272]">{profileData.secondaryDesignation}</p>
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION.base, delay: 0.22, ease: EASE_EDITORIAL }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#1A202C]/85"
            >
              {profileData.heroSummary}
            </motion.p>

            {/* Hairline-framed Signature Pull-Quote with expanding borders */}
            <div className="mt-7 max-w-xl">
              <motion.div
                variants={lineDrawX}
                initial={prefersReduced ? 'visible' : 'hidden'}
                animate="visible"
                custom={0.26}
                className="h-px w-full origin-left bg-[#B86B43]/45"
                aria-hidden="true"
              />
              <motion.blockquote
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: DURATION.base, delay: 0.28, ease: EASE_EDITORIAL }}
                className="py-4 font-serif text-lg sm:text-xl italic text-[#12263F] leading-relaxed"
              >
                &ldquo;{profileData.signatureQuote}&rdquo;
              </motion.blockquote>
              <motion.div
                variants={lineDrawX}
                initial={prefersReduced ? 'visible' : 'hidden'}
                animate="visible"
                custom={0.32}
                className="h-px w-full origin-right bg-[#B86B43]/45"
                aria-hidden="true"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION.base, delay: 0.34, ease: EASE_EDITORIAL }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/about"
                className="group inline-flex items-center gap-2.5 bg-[#12263F] px-6 py-3.5 text-sm font-medium text-[#F4F6F9] transition-all duration-200 hover:bg-[#98522E] hover:-translate-y-0.5 active:scale-[0.985] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B86B43]"
              >
                <span>Explore My Profile</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <button
                type="button"
                onClick={openCvModal}
                className="group inline-flex items-center gap-2 border border-[#12263F]/30 bg-white px-6 py-3.5 text-sm font-medium text-[#12263F] transition-all duration-200 hover:border-[#98522E] hover:text-[#98522E] hover:bg-[#FAFBFD] hover:-translate-y-0.5 active:scale-[0.985] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12263F]"
              >
                <FileText
                  className="h-4 w-4 text-[#98522E] transition-transform duration-200 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <span>Preview &amp; Download CV</span>
              </button>
            </motion.div>
          </div>

          {/* Right Portrait Column with Layered Entrance & Desktop-Only Parallax */}
          <div className="lg:col-span-5">
            <div className="relative pl-0 sm:pl-4 pt-0 sm:pt-4">
              <motion.div
                aria-hidden="true"
                style={{ y: backdropY }}
                initial={prefersReduced ? false : { opacity: 0, x: -12, y: 12 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: DURATION.slow, delay: 0.12, ease: EASE_EDITORIAL }}
                className="pointer-events-none absolute bottom-10 left-0 right-4 top-0 hidden bg-[#12263F] sm:block"
              />
              <motion.div
                aria-hidden="true"
                style={{ y: copperFrameY }}
                initial={prefersReduced ? false : { opacity: 0, x: 10, y: -10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: DURATION.slow, delay: 0.2, ease: EASE_EDITORIAL }}
                className="pointer-events-none absolute -bottom-2 -right-2 left-8 top-8 hidden border border-[#B86B43]/65 sm:block"
              />
              <motion.div
                style={{ y: portraitY }}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: DURATION.slow, delay: 0.08, ease: EASE_EDITORIAL }}
                className="relative bg-[#F4F6F9] p-2 border border-[#12263F]/15"
              >
                <PortraitFrame variant="hero" />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
