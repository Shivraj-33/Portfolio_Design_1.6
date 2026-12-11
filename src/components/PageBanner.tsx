import { ReactNode, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useIsMobileViewport } from '../hooks/useIsMobileViewport';
import {
  DURATION,
  EASE_EDITORIAL,
  lineDrawX,
  lineDrawY,
  textMaskLine,
} from '../motion/presets';

interface PageBannerProps {
  kicker: string;
  title: string;
  subtitle: string;
  meta?: string;
  children?: ReactNode;
}

export function PageBanner({ kicker, title, subtitle, meta, children }: PageBannerProps) {
  const bannerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const isMobile = useIsMobileViewport();
  const disableParallax = Boolean(prefersReduced || isMobile);

  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start start', 'end start'],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, disableParallax ? 0 : 18]);

  return (
    <section
      ref={bannerRef}
      className="relative overflow-hidden border-b border-[#12263F]/12 bg-[#FAFBFD] pt-14 pb-12 sm:pt-20 sm:pb-16"
    >
      {/* Subtle ambient editorial glow and architectural vertical hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(184,107,67,0.06),transparent_50%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12"
      >
        <div className="grid h-full grid-cols-12">
          <motion.div
            variants={lineDrawY}
            initial={prefersReduced ? 'visible' : 'hidden'}
            animate="visible"
            custom={0.08}
            className="col-span-4 origin-top border-r border-[#12263F]/[0.045]"
          />
          <motion.div
            variants={lineDrawY}
            initial={prefersReduced ? 'visible' : 'hidden'}
            animate="visible"
            custom={0.16}
            className="col-span-4 origin-top border-r border-[#12263F]/[0.045]"
          />
          <div className="col-span-4" />
        </div>
      </div>

      <motion.div
        style={{ y: textY }}
        className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: DURATION.base, ease: EASE_EDITORIAL }}
              className="flex items-center gap-3"
            >
              <motion.span
                variants={lineDrawX}
                initial={prefersReduced ? 'visible' : 'hidden'}
                animate="visible"
                custom={0.04}
                className="h-px w-6 origin-left bg-[#B86B43]"
                aria-hidden="true"
              />
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#98522E]">
                {kicker}
              </p>
            </motion.div>

            <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-[#12263F] sm:text-5xl lg:text-[3.25rem] leading-[1.08]">
              <span className="block overflow-hidden py-0.5">
                <motion.span
                  variants={textMaskLine}
                  initial={prefersReduced ? 'visible' : 'hidden'}
                  animate="visible"
                  custom={0.06}
                  className="block"
                >
                  {title}
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION.base, delay: 0.14, ease: EASE_EDITORIAL }}
              className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-[#556272]"
            >
              {subtitle}
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.base, delay: 0.16, ease: EASE_EDITORIAL }}
            className="lg:col-span-4 lg:text-right"
          >
            {meta && (
              <p className="text-xs font-mono text-[#556272] tabular-nums">{meta}</p>
            )}
            {children}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
