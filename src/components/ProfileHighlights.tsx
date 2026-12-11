import { motion, useReducedMotion } from 'motion/react';
import { profileData } from '../data/profile';
import { AnimatedMetricText } from './AnimatedCounter';
import { DURATION, EASE_EDITORIAL, VIEWPORT_ONCE } from '../motion/presets';

export function ProfileHighlights() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-label="Academic Highlights"
      className="border-b border-[#12263F]/12 bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 divide-y divide-[#12263F]/12 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {profileData.highlights.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE.tight}
              transition={{
                duration: DURATION.base,
                delay: idx * 0.07,
                ease: EASE_EDITORIAL,
              }}
              className={`group relative py-7 sm:px-6 transition-colors duration-200 hover:bg-[#FAFBFD] ${
                idx === 0 ? 'lg:pl-0' : ''
              } ${idx === profileData.highlights.length - 1 ? 'lg:pr-0' : ''}`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 top-0 h-[2px] origin-left scale-x-0 bg-[#B86B43] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
              <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#98522E]">
                {item.label}
              </p>
              <p className="mt-2 font-serif text-2xl font-semibold text-[#12263F] tabular-nums transition-colors duration-200 group-hover:text-[#98522E]">
                <AnimatedMetricText text={item.value} />
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#556272]">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
