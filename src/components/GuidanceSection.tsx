import { motion } from 'motion/react';
import { phdGuidanceRecords } from '../data/experience';
import { AnimatedCounter } from './AnimatedCounter';
import {
  DURATION,
  EASE_EDITORIAL,
  VIEWPORT_ONCE,
  fadeUp,
  lineDrawX,
} from '../motion/presets';

interface GuidanceSectionProps {
  variant?: 'light' | 'dark';
}

export function GuidanceSection({ variant = 'light' }: GuidanceSectionProps) {
  const completed = phdGuidanceRecords.filter((item) => item.status === 'Completed');
  const ongoing = phdGuidanceRecords.filter((item) => item.status === 'Ongoing');
  const isDark = variant === 'dark';

  return (
    <div className="space-y-8">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE.default}
        className={`border p-6 sm:p-8 ${
          isDark
            ? 'border-[#F4F6F9]/15 bg-[#0B1829] text-[#F4F6F9]'
            : 'border-[#12263F]/15 bg-[#12263F] text-[#F4F6F9]'
        }`}
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D68D66]">
              Faculty of Commerce &amp; Management · Approved Ph.D. Guide
            </p>
            <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold">
              Doctoral Research Supervision &amp; Mentorship
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#F4F6F9]/80 max-w-2xl">
              Supervising doctoral dissertations across Banking &amp; Finance, Accountancy,
              Financial Management, and Foreign Trade, fostering rigorous empirical inquiry and
              peer-reviewed scholarly publishing.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-xs uppercase tracking-wider text-[#D68D66]">Authorized Domains</p>
            <p className="mt-1.5 text-sm text-[#F4F6F9]/90">
              Banking &amp; Finance · Accountancy · Financial Management · Foreign Trade
            </p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Completed Supervision */}
        <section aria-labelledby="completed-guidance-heading">
          <div className="flex items-baseline justify-between pb-3">
            <h4
              id="completed-guidance-heading"
              className={`font-serif text-xl sm:text-2xl font-semibold ${
                isDark ? 'text-[#F4F6F9]' : 'text-[#12263F]'
              }`}
            >
              Completed Ph.D. Guidance
            </h4>
            <span
              className={`font-mono text-xs tabular-nums ${
                isDark ? 'text-[#D68D66]' : 'text-[#98522E]'
              }`}
            >
              <AnimatedCounter value={completed.length} duration={0.9} /> Awarded
            </span>
          </div>
          <motion.div
            aria-hidden="true"
            variants={lineDrawX}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE.default}
            className={`h-px w-full origin-left ${
              isDark ? 'bg-[#F4F6F9]/20' : 'bg-[#12263F]/15'
            }`}
          />

          <div
            className={`mt-4 divide-y border-b ${
              isDark
                ? 'divide-[#F4F6F9]/12 border-[#F4F6F9]/12'
                : 'divide-[#12263F]/12 border-[#12263F]/12 bg-white border-x'
            }`}
          >
            {completed.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE.default}
                transition={{
                  duration: DURATION.base,
                  delay: idx * 0.05,
                  ease: EASE_EDITORIAL,
                }}
                className={`group relative transition-colors duration-200 ${
                  isDark
                    ? 'py-5 hover:bg-white/[0.03] px-2 -mx-2'
                    : 'p-5 sm:p-6 hover:bg-[#FAFBFD]'
                }`}
              >
                <p
                  className={`text-xs font-mono tabular-nums ${
                    isDark ? 'text-[#D68D66]' : 'text-[#98522E]'
                  }`}
                >
                  Completed · {item.researchArea} · {item.yearOrStage}
                </p>
                <h5
                  className={`mt-2 font-serif text-xl font-semibold transition-colors duration-200 ${
                    isDark
                      ? 'text-[#F4F6F9] group-hover:text-[#D68D66]'
                      : 'text-[#12263F] group-hover:text-[#98522E]'
                  }`}
                >
                  {item.topic}
                </h5>
                <p
                  className={`mt-2 text-xs ${
                    isDark ? 'text-[#F4F6F9]/75' : 'text-[#556272]'
                  }`}
                >
                  {item.scholarName} · {item.university}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Ongoing Supervision */}
        <section aria-labelledby="ongoing-guidance-heading">
          <div className="flex items-baseline justify-between pb-3">
            <h4
              id="ongoing-guidance-heading"
              className={`font-serif text-xl sm:text-2xl font-semibold ${
                isDark ? 'text-[#F4F6F9]' : 'text-[#12263F]'
              }`}
            >
              Ongoing Doctoral Supervision
            </h4>
            <span
              className={`font-mono text-xs tabular-nums ${
                isDark ? 'text-[#F4F6F9]/75' : 'text-[#556272]'
              }`}
            >
              <AnimatedCounter value={ongoing.length} duration={0.9} /> In Progress
            </span>
          </div>
          <motion.div
            aria-hidden="true"
            variants={lineDrawX}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE.default}
            custom={0.08}
            className={`h-px w-full origin-left ${
              isDark ? 'bg-[#F4F6F9]/20' : 'bg-[#12263F]/15'
            }`}
          />

          <div
            className={`mt-4 divide-y border-b ${
              isDark
                ? 'divide-[#F4F6F9]/12 border-[#F4F6F9]/12'
                : 'divide-[#12263F]/12 border-[#12263F]/12 bg-[#FAFBFD] border-x'
            }`}
          >
            {ongoing.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE.default}
                transition={{
                  duration: DURATION.base,
                  delay: idx * 0.05,
                  ease: EASE_EDITORIAL,
                }}
                className={`group relative transition-colors duration-200 ${
                  isDark
                    ? 'py-5 hover:bg-white/[0.03] px-2 -mx-2'
                    : 'p-5 sm:p-6 hover:bg-white'
                }`}
              >
                <p
                  className={`text-xs font-mono tabular-nums ${
                    isDark ? 'text-[#D68D66]' : 'text-[#556272]'
                  }`}
                >
                  Ongoing · {item.researchArea} · {item.yearOrStage}
                </p>
                <h5
                  className={`mt-2 font-serif text-xl font-semibold transition-colors duration-200 ${
                    isDark
                      ? 'text-[#F4F6F9] group-hover:text-[#D68D66]'
                      : 'text-[#12263F] group-hover:text-[#98522E]'
                  }`}
                >
                  {item.topic}
                </h5>
                <p
                  className={`mt-2 text-xs ${
                    isDark ? 'text-[#F4F6F9]/75' : 'text-[#556272]'
                  }`}
                >
                  {item.scholarName} · {item.university}
                </p>
              </motion.article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
