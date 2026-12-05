import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, FileText } from 'lucide-react';
import { profileData } from '../data/profile';
import { PortraitFrame } from './PortraitFrame';
import { useCvModal } from './CvPreviewModal';

export function HeroSection() {
  const { openCvModal } = useCvModal();

  return (
    <section className="relative overflow-x-clip border-b border-[#12263F]/15 bg-[#F4F6F9]">
      {/* Subtle architectural broadsheet grid hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12"
      >
        <div className="grid h-full grid-cols-12">
          <div className="col-span-3 border-r border-[#12263F]/[0.05]" />
          <div className="col-span-4 border-r border-[#12263F]/[0.05]" />
          <div className="col-span-5" />
        </div>
      </div>

      <div className="relative mx-auto max-w-[1320px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#B86B43]" aria-hidden="true" />
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#98522E]">
                {profileData.kicker}
              </p>
            </div>

            <h1 className="mt-5 font-serif text-4xl font-semibold tracking-tight text-[#12263F] sm:text-5xl lg:text-[3.75rem] leading-[1.04]">
              {profileData.fullName}
            </h1>

            <div className="mt-5 space-y-1.5 border-t border-[#12263F]/15 pt-5">
              <p className="text-base sm:text-lg font-medium text-[#1D3554]">
                {profileData.primaryDesignation}
              </p>
              <p className="text-sm text-[#556272]">
                {profileData.primaryInstitution} · {profileData.institutionLocation}
              </p>
              <p className="text-sm text-[#556272]">{profileData.secondaryDesignation}</p>
            </div>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#1A202C]/85">
              {profileData.heroSummary}
            </p>

            {/* Hairline-framed Signature Pull-Quote */}
            <blockquote className="mt-7 max-w-xl border-y border-[#B86B43]/45 py-4 font-serif text-lg sm:text-xl italic text-[#12263F] leading-relaxed">
              &ldquo;{profileData.signatureQuote}&rdquo;
            </blockquote>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2.5 bg-[#12263F] px-6 py-3.5 text-sm font-medium text-[#F4F6F9] transition-colors duration-150 hover:bg-[#98522E] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B86B43]"
              >
                <span>Explore My Profile</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={openCvModal}
                className="inline-flex items-center gap-2 border border-[#12263F]/30 bg-white px-6 py-3.5 text-sm font-medium text-[#12263F] transition-colors duration-150 hover:border-[#98522E] hover:text-[#98522E] hover:bg-[#FAFBFD] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12263F]"
              >
                <FileText className="h-4 w-4 text-[#98522E]" aria-hidden="true" />
                <span>Preview &amp; Download CV</span>
              </button>
            </div>
          </motion.div>

          {/* Right Portrait Column with Architectural Prussian Indigo Backdrop & Copper Frame */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative pl-0 sm:pl-4 pt-0 sm:pt-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-10 left-0 right-4 top-0 hidden bg-[#12263F] sm:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 -right-2 left-8 top-8 hidden border border-[#B86B43]/65 sm:block"
              />
              <div className="relative bg-[#F4F6F9] p-2 border border-[#12263F]/15">
                <PortraitFrame variant="hero" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
