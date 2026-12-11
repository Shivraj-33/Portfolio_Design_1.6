import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, FileText } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { ProfileHighlights } from '../components/ProfileHighlights';
import { AboutSection } from '../components/AboutSection';
import { EducationTimeline } from '../components/EducationTimeline';
import { CareerTimeline } from '../components/CareerTimeline';
import { ResearchSection } from '../components/ResearchSection';
import { PublicationList } from '../components/PublicationList';
import { GuidanceSection } from '../components/GuidanceSection';
import { AchievementGrid } from '../components/AchievementGrid';
import { EventGallery } from '../components/EventGallery';
import { ContactSection } from '../components/ContactSection';
import { useCvModal } from '../components/CvPreviewModal';
import { SPRING, VIEWPORT_ONCE, fadeUp } from '../motion/presets';

const broadsheetChapters = [
  { id: 'chapter-biography', num: '01', label: 'Biography & Ethos' },
  { id: 'chapter-journey', num: '02', label: 'Academic Journey' },
  { id: 'chapter-leadership', num: '03', label: 'Executive Leadership' },
  { id: 'chapter-research', num: '04', label: 'Research Domains' },
  { id: 'chapter-publications', num: '05', label: 'Publications Archive' },
  { id: 'chapter-supervision', num: '06', label: 'Ph.D. Supervision' },
  { id: 'chapter-achievements', num: '07', label: 'Honors & Distinctions' },
  { id: 'chapter-gallery', num: '08', label: 'Activities Gallery' },
  { id: 'chapter-contact', num: '09', label: 'Correspondence' },
];

export function Home() {
  const [activeChapter, setActiveChapter] = useState('chapter-biography');
  const { openCvModal } = useCvModal();

  useEffect(() => {
    const sections = broadsheetChapters
      .map((ch) => document.getElementById(ch.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveChapter(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const jumpToChapter = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 84;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <>
      <HeroSection />
      <ProfileHighlights />

      {/* Asymmetric 12-Column Broadsheet Canvas with Sticky Desktop Chapter Rail */}
      <div className="mx-auto max-w-[1320px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 xl:grid-cols-12 xl:gap-12">
          {/* Left Sticky Chapter Rail (Desktop xl+) */}
          <aside
            aria-label="Broadsheet Chapter Index"
            className="hidden xl:block xl:col-span-3"
          >
            <div className="sticky top-24 border border-[#12263F]/15 bg-white p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#556272]">
                  Broadsheet Index
                </p>
                <span className="font-mono text-[11px] text-[#98522E] tabular-nums">
                  {broadsheetChapters.find((c) => c.id === activeChapter)?.num ?? '01'} / 0
                  {broadsheetChapters.length}
                </span>
              </div>
              <nav className="mt-4 divide-y divide-[#12263F]/10">
                {broadsheetChapters.map((ch) => {
                  const isActive = activeChapter === ch.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => jumpToChapter(ch.id)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`group flex w-full items-center justify-between py-2.5 text-left text-xs transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? 'font-semibold text-[#98522E]'
                          : 'text-[#556272] hover:text-[#12263F]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 transition-transform duration-200 group-hover:translate-x-0.5">
                        <span
                          className={`font-mono text-[11px] tabular-nums transition-colors duration-150 ${
                            isActive ? 'text-[#B86B43]' : 'text-[#556272]/70 group-hover:text-[#98522E]'
                          }`}
                        >
                          {ch.num}
                        </span>
                        <span>{ch.label}</span>
                      </span>
                      <span className="relative h-[1.5px] w-4 shrink-0" aria-hidden="true">
                        {isActive && (
                          <motion.span
                            layoutId="broadsheet-active-bar"
                            transition={SPRING.tab}
                            className="absolute inset-0 bg-[#B86B43]"
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </nav>

              <div className="mt-6 border-t border-[#12263F]/12 pt-5">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={openCvModal}
                  className="flex w-full items-center justify-center gap-2 bg-[#12263F] px-4 py-2.5 text-xs font-medium text-[#F4F6F9] hover:bg-[#98522E] transition-colors cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Preview &amp; Download CV</span>
                </motion.button>
              </div>
            </div>
          </aside>

          {/* Right 9-Column Broadsheet Chapters */}
          <div className="space-y-12 xl:col-span-9">
            {/* Chapter 01: Biography & Ethos */}
            <section
              id="chapter-biography"
              className="border border-[#12263F]/12 bg-white"
            >
              <div className="p-6 sm:p-10">
                <AboutSection embedded />
              </div>
            </section>

            {/* Chapter 02: Academic Journey */}
            <section
              id="chapter-journey"
              className="border border-[#12263F]/12 bg-[#FAFBFD] p-6 sm:p-10"
            >
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE.early}
                className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
              >
                <div>
                  <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#98522E]">
                    02 · Academic Qualifications
                  </p>
                  <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#12263F]">
                    Academic Journey &amp; Degrees
                  </h2>
                </div>
                <Link
                  to="/academic-journey"
                  className="group/link inline-flex items-center gap-2 text-sm font-medium text-[#12263F] hover:text-[#98522E] transition-colors whitespace-nowrap"
                >
                  <span>Full Academic Journey</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </motion.div>
              <EducationTimeline limit={3} />
            </section>

            {/* Chapter 03: Dark Twilight Indigo Executive Leadership Band */}
            <section
              id="chapter-leadership"
              className="bg-[#1D3554] p-6 sm:p-10 text-[#F4F6F9]"
            >
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE.early}
                className="mb-8 flex flex-col gap-4 border-b border-[#F4F6F9]/15 pb-6 sm:flex-row sm:items-end sm:justify-between"
              >
                <div>
                  <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#D68D66]">
                    03 · Executive &amp; Institutional Roles
                  </p>
                  <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#F4F6F9]">
                    Leadership &amp; Governance
                  </h2>
                </div>
                <Link
                  to="/leadership"
                  className="group/link inline-flex items-center gap-2 text-sm font-medium text-[#D68D66] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Explore Leadership</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </motion.div>
              <CareerTimeline variant="dark" />
            </section>

            {/* Chapter 04: Interactive Research Domain Explorer */}
            <section
              id="chapter-research"
              className="border border-[#12263F]/12 bg-[#F4F6F9] p-6 sm:p-10"
            >
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE.early}
                className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
              >
                <div>
                  <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#98522E]">
                    04 · Scholarship &amp; Subject Expertise
                  </p>
                  <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#12263F]">
                    Research &amp; Domain Explorer
                  </h2>
                </div>
                <Link
                  to="/research"
                  className="group/link inline-flex items-center gap-2 text-sm font-medium text-[#12263F] hover:text-[#98522E] transition-colors whitespace-nowrap"
                >
                  <span>Research &amp; Supervision</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </motion.div>
              <ResearchSection />
            </section>

            {/* Chapter 05: Publications Archive with APA & BibTeX Copy */}
            <section
              id="chapter-publications"
              className="border border-[#12263F]/12 bg-white p-6 sm:p-10"
            >
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE.early}
                className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
              >
                <div>
                  <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#98522E]">
                    05 · Books, Textbooks &amp; Papers
                  </p>
                  <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#12263F]">
                    Selected Publications Archive
                  </h2>
                </div>
                <Link
                  to="/publications"
                  className="group/link inline-flex items-center gap-2 border border-[#12263F] px-5 py-2.5 text-sm font-medium text-[#12263F] hover:bg-[#12263F] hover:text-[#F4F6F9] transition-colors whitespace-nowrap"
                >
                  <span>View All Publications</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </motion.div>
              <PublicationList isPreview limit={4} />
            </section>

            {/* Chapter 06: Dark Deep Prussian Indigo Ph.D. Supervision Chapter */}
            <section
              id="chapter-supervision"
              className="bg-[#12263F] p-6 sm:p-10 text-[#F4F6F9]"
            >
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE.early}
                className="mb-8 flex flex-col gap-4 border-b border-[#F4F6F9]/15 pb-6 sm:flex-row sm:items-end sm:justify-between"
              >
                <div>
                  <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#D68D66]">
                    06 · Doctoral Mentorship
                  </p>
                  <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#F4F6F9]">
                    Ph.D. Guidance &amp; Research Supervision
                  </h2>
                </div>
                <Link
                  to="/research"
                  className="group/link inline-flex items-center gap-2 text-sm font-medium text-[#D68D66] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Supervision Details</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </motion.div>
              <GuidanceSection variant="dark" />
            </section>

            {/* Chapter 07: Honors & Distinctions */}
            <section
              id="chapter-achievements"
              className="border border-[#12263F]/12 bg-[#FAFBFD] p-6 sm:p-10"
            >
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE.early}
                className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
              >
                <div>
                  <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#98522E]">
                    07 · Honors &amp; Institutional Service
                  </p>
                  <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#12263F]">
                    Recognitions &amp; Achievements
                  </h2>
                </div>
                <Link
                  to="/achievements"
                  className="group/link inline-flex items-center gap-2 text-sm font-medium text-[#12263F] hover:text-[#98522E] transition-colors whitespace-nowrap"
                >
                  <span>All Achievements</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </motion.div>
              <AchievementGrid limit={3} />
            </section>

            {/* Chapter 08: Academic Activities Gallery */}
            <section
              id="chapter-gallery"
              className="border border-[#12263F]/12 bg-white p-6 sm:p-10"
            >
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE.early}
                className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
              >
                <div>
                  <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#98522E]">
                    08 · Conferences, Seminars &amp; Academic Life
                  </p>
                  <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#12263F]">
                    Academic Activities Gallery
                  </h2>
                </div>
                <Link
                  to="/gallery"
                  className="group/link inline-flex items-center gap-2 text-sm font-medium text-[#12263F] hover:text-[#98522E] transition-colors whitespace-nowrap"
                >
                  <span>Open Full Gallery</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </motion.div>
              <EventGallery showFilters={false} />
            </section>

            {/* Chapter 09: Correspondence */}
            <section
              id="chapter-contact"
              className="border border-[#12263F]/12 bg-[#FAFBFD] p-6 sm:p-10"
            >
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE.early}
                className="mb-8"
              >
                <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#98522E]">
                  09 · Academic Correspondence
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#12263F]">
                  Contact &amp; Professional Connections
                </h2>
              </motion.div>
              <ContactSection />
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
