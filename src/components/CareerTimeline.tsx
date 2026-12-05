import { motion } from 'motion/react';
import { leadershipExperience } from '../data/experience';

interface CareerTimelineProps {
  variant?: 'light' | 'dark';
}

export function CareerTimeline({ variant = 'light' }: CareerTimelineProps) {
  const isDark = variant === 'dark';

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className={`absolute bottom-2 left-[11px] top-2 w-px ${
          isDark ? 'bg-[#F4F6F9]/20' : 'bg-[#12263F]/20'
        }`}
      />
      <ol className="space-y-7">
        {leadershipExperience.map((role, idx) => (
          <motion.li
            key={role.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="relative pl-10"
          >
            <span
              aria-hidden="true"
              className={`absolute left-1.5 top-2 h-3 w-3 ${
                isDark ? 'bg-[#D68D66]' : 'bg-[#98522E]'
              }`}
            />
            <article
              className={`border p-6 sm:p-8 ${
                isDark
                  ? 'border-[#F4F6F9]/15 bg-[#12263F]/80 text-[#F4F6F9]'
                  : 'border-[#12263F]/12 bg-[#FAFBFD] text-[#1A202C]'
              }`}
            >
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
