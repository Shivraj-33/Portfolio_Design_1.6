import { motion } from 'motion/react';
import { PageBanner } from '../components/PageBanner';
import { CareerTimeline } from '../components/CareerTimeline';

const institutionalPillars = [
  {
    number: '01',
    title: 'Directorate & Institutional Strategy',
    description:
      'Guiding academic operations, faculty mentoring, student placement readiness, and industry advisory engagement.',
  },
  {
    number: '02',
    title: 'Quality Council & Accreditation',
    description:
      'Chairing the Institutional Quality Council to align curriculum documentation, research metrics, and student progression with national benchmarks.',
  },
  {
    number: '03',
    title: 'Doctoral & Examination Governance',
    description:
      'Serving as Ph.D. Selection Committee Chairperson, Subject Expert, Paper Setter, and Moderator upholding academic standards.',
  },
];

export function Leadership() {
  return (
    <>
      <PageBanner
        kicker="Governance & Administration"
        title="Institutional Leadership"
        subtitle="Executive academic directorship, quality council stewardship, and university doctoral committee governance."
        meta="14+ Years Executive Academic Leadership"
      />

      <section className="border-b border-[#12263F]/12 bg-[#FFFFFF] py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {institutionalPillars.map((pillar, idx) => (
              <motion.article
                key={pillar.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="border border-[#12263F]/12 bg-[#FAFBFD] p-6 sm:p-7 transition-colors duration-200 hover:bg-white hover:border-[#B86B43]/45"
              >
                <p className="font-mono text-xs text-[#98522E] tabular-nums">
                  {pillar.number}. Governance Pillar
                </p>
                <h2 className="mt-2 font-serif text-xl sm:text-2xl font-semibold text-[#12263F]">
                  {pillar.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#556272]">
                  {pillar.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F4F6F9] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#98522E]">
              Executive Timeline
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#12263F]">
              Senior Academic &amp; Administrative Mandates
            </h2>
          </div>
          <CareerTimeline />
        </div>
      </section>
    </>
  );
}
