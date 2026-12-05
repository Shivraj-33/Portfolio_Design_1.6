import { useState } from 'react';
import { motion } from 'motion/react';
import { profileData } from '../data/profile';

export function ResearchSection() {
  const domains = profileData.researchDomains;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeDomain = domains[activeIndex] ?? domains[0];

  return (
    <div className="grid grid-cols-1 border border-[#12263F]/15 bg-white lg:grid-cols-12">
      {/* Left Interactive Domain Selector */}
      <div
        role="tablist"
        aria-label="Research Domains"
        className="divide-y divide-[#12263F]/12 border-b border-[#12263F]/15 lg:col-span-5 lg:border-b-0 lg:border-r"
      >
        {domains.map((domain, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={domain.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`research-panel-${domain.id}`}
              id={`research-tab-${domain.id}`}
              onClick={() => setActiveIndex(index)}
              className={`group relative flex w-full items-start justify-between gap-4 p-5 sm:p-6 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#12263F] ${
                isActive
                  ? 'bg-[#12263F] text-[#F4F6F9]'
                  : 'bg-[#FAFBFD] text-[#12263F] hover:bg-white'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="research-active-bar"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 top-0 w-[3px] bg-[#D68D66]"
                />
              )}
              <div>
                <span
                  className={`block font-mono text-[11px] uppercase tracking-[0.14em] tabular-nums ${
                    isActive ? 'text-[#D68D66]' : 'text-[#556272]'
                  }`}
                >
                  0{index + 1}. Domain
                </span>
                <span className="mt-1.5 block font-serif text-xl font-semibold leading-snug">
                  {domain.title}
                </span>
              </div>
              <span
                aria-hidden="true"
                className={`mt-1 font-mono text-xs transition-transform duration-200 ${
                  isActive
                    ? 'text-[#D68D66] translate-x-1'
                    : 'text-[#556272] group-hover:translate-x-1'
                }`}
              >
                &rarr;
              </span>
            </button>
          );
        })}
      </div>

      {/* Right Editorial Detail Dossier Panel */}
      <div
        role="tabpanel"
        id={`research-panel-${activeDomain.id}`}
        aria-labelledby={`research-tab-${activeDomain.id}`}
        className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-7"
      >
        <motion.div
          key={activeDomain.id}
          initial={{ opacity: 0.35, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#98522E] tabular-nums">
            0{activeIndex + 1}. Active Inquiry Portfolio
          </p>
          <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#12263F]">
            {activeDomain.title}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-[#1A202C]/90">
            {activeDomain.summary}
          </p>

          <dl className="mt-7 space-y-5 border-t border-[#12263F]/12 pt-6 text-sm">
            <div>
              <dt className="text-xs font-medium uppercase tracking-[0.12em] text-[#556272]">
                Empirical &amp; Analytical Methodology
              </dt>
              <dd className="mt-1.5 leading-relaxed text-[#1A202C]/85">
                {activeDomain.methodology}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-[0.12em] text-[#556272]">
                Representative Scholarship
              </dt>
              <dd className="mt-1.5 font-serif text-base italic text-[#12263F]">
                {activeDomain.representativeWork}
              </dd>
            </div>
          </dl>
        </motion.div>

        <div className="mt-8 border-t border-[#12263F]/12 pt-4">
          <p className="text-xs font-mono text-[#98522E]">
            {activeDomain.focusAreas.join(' · ')}
          </p>
        </div>
      </div>
    </div>
  );
}
