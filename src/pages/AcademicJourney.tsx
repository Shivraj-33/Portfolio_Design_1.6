import { motion } from 'motion/react';
import { PageBanner } from '../components/PageBanner';
import { EducationTimeline } from '../components/EducationTimeline';
import { professionalDevelopment } from '../data/education';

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
          <div className="mb-10">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#98522E]">
              Chronological Record
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#12263F]">
              Academic Degrees &amp; Qualifications
            </h2>
          </div>
          <EducationTimeline />
        </div>
      </section>

      <section className="bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#98522E]">
              Continuous Academic Service
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#12263F]">
              Professional Development &amp; Quality Assurance
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {professionalDevelopment.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group relative border border-[#12263F]/12 bg-[#FAFBFD] p-6 sm:p-7 transition-colors duration-200 hover:bg-white hover:border-[#B86B43]/45"
              >
                <p className="text-xs font-mono text-[#98522E]">{item.category}</p>
                <h3 className="mt-2 font-serif text-xl sm:text-2xl font-semibold text-[#12263F]">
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
