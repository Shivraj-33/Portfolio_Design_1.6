import { ReactNode, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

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
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start start', 'end start'],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 18]);

  return (
    <section
      ref={bannerRef}
      className="relative overflow-hidden border-b border-[#12263F]/12 bg-[#FAFBFD] pt-14 pb-12 sm:pt-20 sm:pb-16"
    >
      <motion.div
        style={{ y: textY }}
        className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <div className="flex items-center gap-3">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="h-px w-6 origin-left bg-[#B86B43]"
                aria-hidden="true"
              />
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#98522E]">
                {kicker}
              </p>
            </div>
            <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-[#12263F] sm:text-5xl lg:text-[3.25rem] leading-[1.08]">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-[#556272]">
              {subtitle}
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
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
