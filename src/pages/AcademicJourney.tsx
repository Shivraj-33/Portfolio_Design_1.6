import { motion } from 'motion/react';
import { PageBanner } from '../components/PageBanner';
import { EducationTimeline } from '../components/EducationTimeline';
import { professionalDevelopment } from '../data/education';
import { DURATION, EASE_EDITORIAL, VIEWPORT_ONCE, fadeUp } from '../motion/presets';

export function AcademicJourney() {
  return (
    <>
      <PageBanner
        kicker="Qualifications & Training"
        title="Academic Journey"
        subtitle="Chronological progression across commerce, management, research methodology, and doctoral scholarship in Banking and Finance."
        meta="Ph.D. · M.Phil. · M.B.A. · M.Com. · B.Com."
      />

      <section className="border-b border-[#12263F]/12 bg-[#F4F6F9] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE.default}
            className="mb-10"
          >
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#98522E]">
              Chronological Record
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#12263F]">
              Academic Degrees &amp; Qualifications
            </h2>
          </motion.div>
          <EducationTimeline />
        </div>
      </section>

      <section className="bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE.default}
            className="mb-10"
          >
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#98522E]">
              Continuous Academic Service
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#12263F]">
              Professional Development &amp; Quality Assurance
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {professionalDevelopment.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE.default}
                transition={{
                  duration: DURATION.base,
                  delay: idx * 0.06,
                  ease: EASE_EDITORIAL,
                }}
                className="group relative border border-[#12263F]/12 bg-[#FAFBFD] p-6 sm:p-7 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-[#B86B43]/50"
              >
                <p className="text-xs font-mono text-[#98522E]">{item.category}</p>
                <h3 className="mt-2 font-serif text-xl sm:text-2xl font-semibold text-[#12263F] group-hover:text-[#98522E] transition-colors duration-200">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#556272]">{item.body}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
