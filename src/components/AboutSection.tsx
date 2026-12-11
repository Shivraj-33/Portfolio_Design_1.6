import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { profileData } from '../data/profile';
import { EditorialImage } from './EditorialImage';
import { DURATION, EASE_EDITORIAL, VIEWPORT_ONCE, fadeUp, lineDrawX } from '../motion/presets';

interface AboutSectionProps {
  embedded?: boolean;
}

export function AboutSection({ embedded = false }: AboutSectionProps) {
  const prefersReduced = useReducedMotion();

  const content = (
    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Left Visual Column */}
      <motion.div
        variants={fadeUp}
        initial={prefersReduced ? 'visible' : 'hidden'}
        whileInView="visible"
        viewport={VIEWPORT_ONCE.default}
        className="lg:col-span-5"
      >
        <figure>
          <div className="border border-[#12263F]/15 p-2 bg-[#F4F6F9]">
            <EditorialImage
              src="/src/assets/images/academic_library_archive_1796142246102.jpg"
              alt="Commerce and finance academic reading room representing scholarly research heritage"
              aspectClass="aspect-[4/3]"
            />
          </div>
          <figcaption className="mt-3 text-xs italic font-serif text-[#556272]">
            Scholarly Stewardship — Finance, Banking &amp; Management Education Archive
          </figcaption>
        </figure>
      </motion.div>

      {/* Right Narrative Column */}
      <motion.div
        variants={fadeUp}
        initial={prefersReduced ? 'visible' : 'hidden'}
        whileInView="visible"
        viewport={VIEWPORT_ONCE.default}
        custom={0.06}
        className="lg:col-span-7"
      >
        <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#98522E]">
          01 · Biography &amp; Ethos
        </p>
        <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#12263F] leading-tight">
          {profileData.aboutHeading}
        </h2>

        <div className="mt-5 space-y-4 text-base leading-relaxed text-[#1A202C]/90 max-w-2xl">
          <p className="editorial-dropcap">{profileData.aboutSummary[0]}</p>
          <p>{profileData.aboutSummary[1]}</p>
        </div>

        <div className="mt-7">
          <motion.div
            variants={lineDrawX}
            initial={prefersReduced ? 'visible' : 'hidden'}
            whileInView="visible"
            viewport={VIEWPORT_ONCE.default}
            className="h-px w-full origin-left bg-[#12263F]/12"
            aria-hidden="true"
          />
          <div className="grid grid-cols-1 gap-6 pt-6 sm:grid-cols-2">
            <motion.div
              variants={fadeUp}
              initial={prefersReduced ? 'visible' : 'hidden'}
              whileInView="visible"
              viewport={VIEWPORT_ONCE.default}
              custom={0.06}
            >
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#556272]">
                Academic Philosophy
              </p>
              <p className="mt-2 font-serif text-lg italic text-[#12263F] leading-relaxed">
                &ldquo;{profileData.teachingPhilosophy.quote}&rdquo;
              </p>
            </motion.div>
            <motion.div
              variants={fadeUp}
              initial={prefersReduced ? 'visible' : 'hidden'}
              whileInView="visible"
              viewport={VIEWPORT_ONCE.default}
              custom={0.12}
            >
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#556272]">
                Core Research Interests
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#1A202C]/85">
                Banking &amp; Finance · Financial Management · Direct Taxation · Accountancy · Foreign Trade · Wealth-Tech Literacy
              </p>
            </motion.div>
          </div>
        </div>

        <div className="mt-7">
          <Link
            to="/about"
            className="group inline-flex items-center gap-2 border border-[#12263F] px-5 py-2.5 text-sm font-medium text-[#12263F] hover:bg-[#12263F] hover:text-[#F4F6F9] active:scale-[0.985] transition-all duration-200 whitespace-nowrap"
          >
            <span>Read Full Biography</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </motion.div>
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <motion.section
      initial={prefersReduced ? false : { opacity: 0.9 }}
      whileInView={{ opacity: 1 }}
      viewport={VIEWPORT_ONCE.early}
      transition={{ duration: DURATION.base, ease: EASE_EDITORIAL }}
      className="border-b border-[#12263F]/12 bg-[#F4F6F9] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">{content}</div>
    </motion.section>
  );
}
