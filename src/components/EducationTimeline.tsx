import { motion, useReducedMotion } from 'motion/react';
import { educationTimeline } from '../data/education';
import { DURATION, EASE_EDITORIAL, VIEWPORT_ONCE, lineDrawY } from '../motion/presets';

interface EducationTimelineProps {
  limit?: number;
}

export function EducationTimeline({ limit }: EducationTimelineProps) {
  const items = limit ? educationTimeline.slice(0, limit) : educationTimeline;
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative">
      {/* Animated Vertical Timeline Spine */}
      <motion.div
        aria-hidden="true"
        variants={lineDrawY}
        initial={prefersReduced ? 'visible' : 'hidden'}
        whileInView="visible"
        viewport={VIEWPORT_ONCE.early}
        className="absolute bottom-6 left-[5px] top-6 hidden w-px origin-top bg-[#12263F]/15 sm:block"
      />

      <div className="divide-y divide-[#12263F]/15 border-y border-[#12263F]/15">
        {items.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE.early}
            transition={{
              duration: DURATION.base,
              delay: idx * 0.05,
              ease: EASE_EDITORIAL,
            }}
            className="group relative grid grid-cols-1 gap-4 py-7 sm:py-8 sm:pl-7 lg:grid-cols-12 lg:gap-8 transition-colors duration-200 hover:bg-white/70"
          >
            {/* Animated Copper Milestone Node */}
            <motion.span
              aria-hidden="true"
              initial={prefersReduced ? false : { scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={VIEWPORT_ONCE.early}
              transition={{
                duration: DURATION.fast,
                delay: idx * 0.05 + 0.08,
                ease: EASE_EDITORIAL,
              }}
              className="absolute left-0 top-9 hidden h-[11px] w-[11px] border border-[#B86B43] bg-[#F4F6F9] transition-all duration-200 group-hover:scale-125 group-hover:bg-[#98522E] sm:block"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 top-0 h-[1.5px] origin-left scale-x-0 bg-[#B86B43]/75 transition-transform duration-300 ease-out group-hover:scale-x-100"
            />

            <div className="lg:col-span-3">
              <p className="font-mono text-sm font-medium text-[#98522E] tabular-nums">
                {item.period}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#556272]">
                {item.specialization}
              </p>
            </div>

            <div className="lg:col-span-9">
              <h3 className="font-serif text-2xl font-semibold text-[#12263F] transition-colors duration-200 group-hover:text-[#98522E]">
                {item.degree}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#556272]">{item.institution}</p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#1A202C]/85">
                {item.description}
              </p>

              {item.milestones.length > 0 && (
                <ul className="mt-4 flex flex-col gap-1.5 text-xs text-[#556272]">
                  {item.milestones.map((milestone) => (
                    <li key={milestone} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[#B86B43]">
                        —
                      </span>
                      <span>{milestone}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
