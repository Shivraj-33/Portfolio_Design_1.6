import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, FileText } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { PortraitFrame } from '../components/PortraitFrame';
import { useCvModal } from '../components/CvPreviewModal';
import { profileData } from '../data/profile';
import { DURATION, EASE_EDITORIAL, VIEWPORT_ONCE, fadeUp, lineDrawX } from '../motion/presets';

export function About() {
  const { openCvModal } = useCvModal();
  const prefersReduced = useReducedMotion();

  return (
    <>
      <PageBanner
        kicker="Profile & Biography"
        title={profileData.fullName}
        subtitle={`${profileData.primaryDesignation} at ${profileData.primaryInstitution}, ${profileData.secondaryDesignation}, and Author.`}
        meta="B.Com · M.Com · MBA · M.Phil · Ph.D."
      />

      <section className="border-b border-[#12263F]/12 bg-[#F4F6F9] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <PortraitFrame variant="about" />
              <motion.div
                variants={fadeUp}
                initial={prefersReduced ? 'visible' : 'hidden'}
                whileInView="visible"
                viewport={VIEWPORT_ONCE.default}
                className="mt-6 border border-[#12263F]/12 bg-white p-6 transition-colors duration-200 hover:border-[#B86B43]/40"
              >
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#98522E]">
                  Quick Dossier
                </p>
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="text-xs text-[#556272]">Current Institutional Role</dt>
                    <dd className="font-medium text-[#12263F]">
                      {profileData.primaryDesignation}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#556272]">Institution</dt>
                    <dd className="text-[#1A202C]">{profileData.primaryInstitution}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#556272]">Research Governance</dt>
                    <dd className="text-[#1A202C]">{profileData.secondaryDesignation}</dd>
                  </div>
                </dl>
                <button
                  type="button"
                  onClick={openCvModal}
                  className="group mt-6 flex w-full items-center justify-center gap-2 bg-[#12263F] px-4 py-2.5 text-xs font-medium text-[#F4F6F9] hover:bg-[#98522E] active:scale-[0.985] transition-all cursor-pointer"
                >
                  <FileText
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span>Preview &amp; Download CV</span>
                </button>
              </motion.div>
            </div>

            <div className="lg:col-span-7 space-y-10">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#98522E]">
                  Professional Biography
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#12263F]">
                  {profileData.aboutHeading}
                </h2>
                <div className="mt-6 space-y-5 text-base leading-relaxed text-[#1A202C]/90 max-w-2xl">
                  {profileData.aboutSummary.map((paragraph, i) => (
                    <motion.p
                      key={i}
                      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={VIEWPORT_ONCE.early}
                      transition={{
                        duration: DURATION.base,
                        delay: i * 0.06,
                        ease: EASE_EDITORIAL,
                      }}
                      className={i === 0 ? 'editorial-dropcap' : undefined}
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>
              </div>

              {/* Teaching & Leadership Philosophies */}
              <div>
                <motion.div
                  variants={lineDrawX}
                  initial={prefersReduced ? 'visible' : 'hidden'}
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE.default}
                  className="h-px w-full origin-left bg-[#12263F]/12"
                  aria-hidden="true"
                />
                <div className="grid grid-cols-1 gap-6 pt-8 sm:grid-cols-2">
                  <motion.article
                    variants={fadeUp}
                    initial={prefersReduced ? 'visible' : 'hidden'}
                    whileInView="visible"
                    viewport={VIEWPORT_ONCE.default}
                    custom={0.04}
                    className="border border-[#12263F]/12 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B86B43]/45"
                  >
                    <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#98522E]">
                      Teaching Philosophy
                    </p>
                    <h3 className="mt-2 font-serif text-xl sm:text-2xl font-semibold text-[#12263F]">
                      {profileData.teachingPhilosophy.title}
                    </h3>
                    <blockquote className="mt-3 font-serif text-base italic text-[#12263F]/90 border-y border-[#B86B43]/35 py-3">
                      &ldquo;{profileData.teachingPhilosophy.quote}&rdquo;
                    </blockquote>
                    <p className="mt-3 text-sm leading-relaxed text-[#556272]">
                      {profileData.teachingPhilosophy.body}
                    </p>
                  </motion.article>

                  <motion.article
                    variants={fadeUp}
                    initial={prefersReduced ? 'visible' : 'hidden'}
                    whileInView="visible"
                    viewport={VIEWPORT_ONCE.default}
                    custom={0.1}
                    className="border border-[#12263F]/12 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B86B43]/45"
                  >
                    <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#98522E]">
                      Leadership Philosophy
                    </p>
                    <h3 className="mt-2 font-serif text-xl sm:text-2xl font-semibold text-[#12263F]">
                      {profileData.leadershipPhilosophy.title}
                    </h3>
                    <blockquote className="mt-3 font-serif text-base italic text-[#12263F]/90 border-y border-[#B86B43]/35 py-3">
                      &ldquo;{profileData.leadershipPhilosophy.quote}&rdquo;
                    </blockquote>
                    <p className="mt-3 text-sm leading-relaxed text-[#556272]">
                      {profileData.leadershipPhilosophy.body}
                    </p>
                  </motion.article>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 border-t border-[#12263F]/12 pt-8">
                <Link
                  to="/academic-journey"
                  className="group inline-flex items-center gap-2 bg-[#12263F] px-5 py-2.5 text-sm font-medium text-[#F4F6F9] hover:bg-[#98522E] active:scale-[0.985] transition-all"
                >
                  <span>View Academic Journey</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  to="/publications"
                  className="inline-flex items-center gap-2 border border-[#12263F]/30 bg-white px-5 py-2.5 text-sm font-medium text-[#12263F] hover:border-[#98522E] hover:text-[#98522E] transition-colors"
                >
                  <span>Browse Publications</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
