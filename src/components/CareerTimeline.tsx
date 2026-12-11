import { motion, useReducedMotion } from 'motion/react';
import { leadershipExperience } from '../data/experience';
import { DURATION, EASE_EDITORIAL, VIEWPORT_ONCE, lineDrawY } from '../motion/presets';

interface CareerTimelineProps {
  variant?: 'light' | 'dark';
}

export function CareerTimeline({ variant = 'light' }: CareerTimelineProps) {
  const isDark = variant === 'dark';
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative">
      <motion.div
        aria-hidden="true"
        variants={lineDrawY}
        initial={prefersReduced ? 'visible' : 'hidden'}
        whileInView="visible"
        viewport={VIEWPORT_ONCE.early}
        className={`absolute bottom-2 left-[11px] top-2 w-px origin-top ${
          isDark ? 'bg-[#F4F6F9]/25' : 'bg-[#12263F]/20'
        }`}
      />
      <ol className="space-y-7">
        {leadershipExperience.map((role, idx) => (
          <motion.li
            key={role.id}
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE.early}
            transition={{
              duration: DURATION.base,
              delay: idx * 0.06,
              ease: EASE_EDITORIAL,
            }}
            className="group relative pl-10"
          >
            <motion.span
              aria-hidden="true"
              initial={prefersReduced ? false : { scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={VIEWPORT_ONCE.early}
              transition={{
                duration: DURATION.fast,
                delay: idx * 0.06 + 0.08,
                ease: EASE_EDITORIAL,
              }}
              className={`absolute left-1.5 top-2 h-3 w-3 transition-transform duration-200 group-hover:scale-125 ${
                isDark ? 'bg-[#D68D66]' : 'bg-[#98522E]'
              }`}
            />
            <article
              className={`relative overflow-hidden border p-6 sm:p-8 transition-all duration-200 group-hover:-translate-y-0.5 ${
                isDark
                  ? 'border-[#F4F6F9]/15 bg-[#12263F]/80 text-[#F4F6F9] group-hover:border-[#D68D66]/45'
                  : 'border-[#12263F]/12 bg-[#FAFBFD] text-[#1A202C] group-hover:bg-white group-hover:border-[#B86B43]/45'
              }`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute left-0 right-0 top-0 h-[1.5px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 ${
                  isDark ? 'bg-[#D68D66]' : 'bg-[#B86B43]'
                }`}
              />
              <div
                className={`flex flex-wrap items-baseline justify-between gap-2 border-b pb-4 ${
                  isDark ? 'border-[#F4F6F9]/15' : 'border-[#12263F]/10'
                }`}
              >
                <div>
                  <h3
                    className={`font-serif text-xl sm:text-2xl font-semibold ${
                      isDark ? 'text-[#F4F6F9]' : 'text-[#12263F]'
                    }`}
                  >
                    {role.position}
                  </h3>
                  <p
                    className={`mt-1 text-sm font-medium ${
                      isDark ? 'text-[#D68D66]' : 'text-[#98522E]'
                    }`}
                  >
                    {role.organization} <span aria-hidden="true">·</span> {role.location}
                  </p>
                </div>
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isDark ? 'text-[#F4F6F9]/75' : 'text-[#556272]'
                  }`}
                >
                  {role.duration}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p
                    className={`text-[11px] font-medium tracking-[0.14em] uppercase ${
                      isDark ? 'text-[#D68D66]/95' : 'text-[#556272]'
                    }`}
                  >
                    Key Responsibilities
                  </p>
                  <ul
                    className={`mt-2.5 space-y-2 text-sm leading-relaxed ${
                      isDark ? 'text-[#F4F6F9]/85' : 'text-[#1A202C]/85'
                    }`}
                  >
                    {role.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className={`mt-1.5 h-1.5 w-1.5 shrink-0 ${
                            isDark ? 'bg-[#D68D66]' : 'bg-[#B86B43]'
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`lg:col-span-5 lg:border-l lg:pl-6 ${
                    isDark ? 'lg:border-[#F4F6F9]/15' : 'lg:border-[#12263F]/10'
                  }`}
                >
                  <p
                    className={`text-[11px] font-medium tracking-[0.14em] uppercase ${
                      isDark ? 'text-[#D68D66]/95' : 'text-[#556272]'
                    }`}
                  >
                    Institutional Impact
                  </p>
                  <ul
                    className={`mt-2.5 space-y-2 text-sm leading-relaxed ${
                      isDark ? 'text-[#F4F6F9]/85' : 'text-[#1A202C]/85'
                    }`}
                  >
                    {role.contributions.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className={isDark ? 'text-[#D68D66]' : 'text-[#B86B43]'}
                        >
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
