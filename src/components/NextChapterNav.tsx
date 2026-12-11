import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { VIEWPORT_ONCE, fadeUp } from '../motion/presets';

interface ChapterLink {
  path: string;
  chapter: string;
  title: string;
  description: string;
}

const chapterSequence: ChapterLink[] = [
  {
    path: '/',
    chapter: '01',
    title: 'Overview & Broadsheet',
    description: 'Return to the executive portfolio overview and interactive chapter index.',
  },
  {
    path: '/about',
    chapter: '02',
    title: 'About & Philosophy',
    description: 'Explore academic biography, classroom pedagogy, and leadership ethos.',
  },
  {
    path: '/academic-journey',
    chapter: '03',
    title: 'Academic Journey',
    description: 'Review chronological degrees, specializations, and faculty development.',
  },
  {
    path: '/leadership',
    chapter: '04',
    title: 'Institutional Leadership',
    description: 'Examine directorship mandates, accreditation governance, and committees.',
  },
  {
    path: '/research',
    chapter: '05',
    title: 'Research & Ph.D. Guidance',
    description: 'Inspect active research domains alongside completed and ongoing scholars.',
  },
  {
    path: '/publications',
    chapter: '06',
    title: 'Publications Archive',
    description: 'Search authored textbooks, journal papers, and export APA or BibTeX citations.',
  },
  {
    path: '/achievements',
    chapter: '07',
    title: 'Achievements & Honors',
    description: 'View distinguished educator honors, fellowships, and quality awards.',
  },
  {
    path: '/gallery',
    chapter: '08',
    title: 'Academic Gallery',
    description: 'Browse curated plates of symposia, workshops, and book releases.',
  },
  {
    path: '/contact',
    chapter: '09',
    title: 'Contact & Correspondence',
    description: 'Reach the academic office or submit an institutional inquiry.',
  },
];

export function NextChapterNav() {
  const { pathname } = useLocation();
  if (pathname === '/') return null;

  const currentIdx = chapterSequence.findIndex((item) => item.path === pathname);
  const nextChapter =
    currentIdx === -1
      ? chapterSequence[0]
      : chapterSequence[(currentIdx + 1) % chapterSequence.length];

  return (
    <section
      aria-label="Next Chapter Navigation"
      className="border-t border-[#12263F]/15 bg-[#E6ECF2]/75 py-12 sm:py-14"
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE.early}
        className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12"
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#98522E] tabular-nums">
              Continue Reading · Chapter {nextChapter.chapter}
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#12263F]">
              {nextChapter.title}
            </h2>
            <p className="mt-1.5 text-sm text-[#556272] max-w-xl">
              {nextChapter.description}
            </p>
          </div>

          <Link
            to={nextChapter.path}
            className="group inline-flex items-center gap-3 self-start bg-[#12263F] px-6 py-3.5 text-sm font-medium text-[#F4F6F9] transition-all duration-200 hover:bg-[#98522E] hover:-translate-y-0.5 whitespace-nowrap shrink-0 sm:self-center"
          >
            <span>Next: {nextChapter.title}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
