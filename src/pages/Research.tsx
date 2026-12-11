import { motion } from 'motion/react';
import { PageBanner } from '../components/PageBanner';
import { ResearchSection } from '../components/ResearchSection';
import { GuidanceSection } from '../components/GuidanceSection';
import { VIEWPORT_ONCE, fadeUp } from '../motion/presets';

export function Research() {
  return (
    <>
      <PageBanner
        kicker="Inquiry & Doctoral Supervision"
        title="Research & Ph.D. Guidance"
        subtitle="Scholarly investigation in Banking, Financial Management, Direct Taxation, Wealth-Tech Literacy, and Doctoral Research Mentorship."
        meta="12 Doctoral Scholars · 4 Research Domains"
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
              Subject Expertise
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#12263F]">
              Core Research Domains &amp; Collaborative Themes
            </h2>
          </motion.div>
          <ResearchSection />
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
              University Supervision Registry
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#12263F]">
              Doctoral Guidance: Completed &amp; Ongoing
            </h2>
          </motion.div>
          <GuidanceSection />
        </div>
      </section>
    </>
  );
}
