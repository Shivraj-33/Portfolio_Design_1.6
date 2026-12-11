import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, FileText, Menu, X, ChevronRight } from 'lucide-react';
import { profileData } from '../data/profile';
import { useCvModal } from './CvPreviewModal';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';
import { DURATION, EASE_EDITORIAL, SPRING, drawerPanel, modalBackdrop } from '../motion/presets';

const primaryNavLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/academic-journey', label: 'Journey' },
  { to: '/research', label: 'Research' },
  { to: '/publications', label: 'Publications' },
];

const allDirectoryPages = [
  {
    to: '/',
    label: 'Home',
    summary: 'Executive overview, highlights, and academic snapshot',
  },
  {
    to: '/about',
    label: 'About',
    summary: 'Full biography, teaching and leadership philosophy',
  },
  {
    to: '/academic-journey',
    label: 'Academic Journey',
    summary: 'Verified degrees, institutions, and faculty development',
  },
  {
    to: '/leadership',
    label: 'Leadership',
    summary: 'Institutional directorship, quality council, and doctoral committees',
  },
  {
    to: '/research',
    label: 'Research',
    summary: 'Core domains, research projects, and Ph.D. supervision',
  },
  {
    to: '/publications',
    label: 'Publications',
    summary: 'Searchable archive of ISBN textbooks and journal themes',
  },
  {
    to: '/achievements',
    label: 'Achievements',
    summary: 'University recognitions, memberships, and honors',
  },
  {
    to: '/gallery',
    label: 'Gallery',
    summary: 'Editorial plates of conferences, seminars, and academic events',
  },
  {
    to: '/contact',
    label: 'Contact',
    summary: 'Institutional address, profile links, and inquiry form',
  },
];

export function SiteHeader() {
  const location = useLocation();
  const { openCvModal } = useCvModal();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  useBodyScrollLock(drawerOpen);
  useModalFocusTrap(drawerOpen, drawerRef);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  const isDrawerRouteActive = ['/leadership', '/achievements', '/gallery'].includes(
    location.pathname
  );

  return (
    <>
      <motion.header
        initial={prefersReduced ? false : { opacity: 0.75, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DURATION.fast, ease: EASE_EDITORIAL }}
        className={`sticky top-0 z-40 border-b transition-all duration-200 ${
          scrolled
            ? 'border-[#12263F]/15 bg-[#F4F6F9]/95 backdrop-blur-sm shadow-[0_1px_12px_rgba(18,38,63,0.05)]'
            : 'border-[#12263F]/10 bg-[#F4F6F9]'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className="group flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12263F]"
          >
            <span className="flex h-8 w-8 items-center justify-center border border-[#B86B43]/60 bg-[#12263F] font-serif text-xs font-semibold tracking-wider text-[#F4F6F9] transition-all duration-200 group-hover:bg-[#98522E] group-hover:scale-105">
              {profileData.monogram}
            </span>
            <span className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#12263F]">
              {profileData.shortName}
            </span>
          </Link>

          {/* Zone 2: Primary Navigation (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#1A202C]"
          >
            {primaryNavLinks.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`group relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12263F] ${
                    active
                      ? 'text-[#12263F] font-semibold'
                      : 'text-[#556272] hover:text-[#12263F]'
                  }`}
                >
                  {item.label}
                  {!active && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] origin-left scale-x-0 bg-[#12263F]/35 transition-transform duration-200 ease-out group-hover:scale-x-100"
                    />
                  )}
                  {active && (
                    <motion.span
                      layoutId="header-nav-underline"
                      transition={SPRING.nav}
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#B86B43]"
                    />
                  )}
                </Link>
              );
            })}

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="academic-directory-drawer"
              className={`group relative inline-flex items-center gap-1.5 py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12263F] ${
                isDrawerRouteActive
                  ? 'text-[#12263F] font-semibold'
                  : 'text-[#556272] hover:text-[#12263F]'
              }`}
            >
              <span>More</span>
              <Menu
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110"
                aria-hidden="true"
              />
              {!isDrawerRouteActive && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] origin-left scale-x-0 bg-[#12263F]/35 transition-transform duration-200 ease-out group-hover:scale-x-100"
                />
              )}
              {isDrawerRouteActive && (
                <motion.span
                  layoutId="header-nav-underline"
                  transition={SPRING.nav}
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#B86B43]"
                />
              )}
            </button>
          </nav>

          {/* Zone 3: Primary Action & Mobile Drawer Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="group hidden lg:inline-flex items-center gap-2 bg-[#12263F] px-4 py-2 text-xs font-medium tracking-wide text-[#F4F6F9] transition-all duration-150 hover:bg-[#98522E] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B86B43]"
            >
              <span>Contact</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation directory"
              aria-expanded={drawerOpen}
              aria-controls="academic-directory-drawer"
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center border border-[#12263F]/20 text-[#12263F] hover:bg-[#E6ECF2] active:scale-95 transition-all cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Slide-out Directory Drawer (Desktop "More" + Mobile Full Menu) */}
      <AnimatePresence>
        {drawerOpen && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label="Portfolio Page Directory"
            id="academic-directory-drawer"
          >
            <motion.div
              variants={modalBackdrop}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-0 bg-[#0B1829]/55 backdrop-blur-[2px]"
              onClick={() => setDrawerOpen(false)}
            />
            <motion.aside
              ref={drawerRef}
              tabIndex={-1}
              variants={drawerPanel}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative z-10 flex h-full w-full max-w-md flex-col justify-between border-l border-[#12263F]/15 bg-[#F4F6F9] p-6 sm:p-8 overflow-y-auto shadow-2xl focus:outline-none"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#12263F]/12 pb-5">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#98522E]">
                      Academic Index
                    </p>
                    <p className="mt-1 font-serif text-2xl font-semibold text-[#12263F]">
                      {profileData.fullName}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close navigation directory"
                    className="flex h-10 w-10 items-center justify-center border border-[#12263F]/20 text-[#1A202C] hover:bg-[#E6ECF2] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12263F]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav
                  aria-label="Complete Portfolio Directory"
                  className="mt-6 divide-y divide-[#12263F]/10"
                >
                  {allDirectoryPages.map((page, idx) => {
                    const active = location.pathname === page.to;
                    const chapterNum = `0${idx + 1}`;
                    return (
                      <motion.div
                        key={page.to}
                        initial={prefersReduced ? false : { opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.24,
                          delay: 0.04 + idx * 0.025,
                          ease: EASE_EDITORIAL,
                        }}
                      >
                        <Link
                          to={page.to}
                          onClick={() => setDrawerOpen(false)}
                          className={`group flex items-center justify-between px-2 -mx-2 py-3.5 transition-colors duration-200 hover:bg-white/75 ${
                            active
                              ? 'text-[#98522E] bg-white/60'
                              : 'text-[#1A202C] hover:text-[#12263F]'
                          }`}
                        >
                          <div className="flex items-baseline gap-3 pr-4">
                            <span
                              className={`font-mono text-[11px] tabular-nums ${
                                active ? 'text-[#B86B43]' : 'text-[#556272]/70'
                              }`}
                            >
                              {chapterNum}
                            </span>
                            <div>
                              <span className="block font-serif text-lg font-semibold">
                                {page.label}
                              </span>
                              <span className="block text-xs text-[#556272] mt-0.5">
                                {page.summary}
                              </span>
                            </div>
                          </div>
                          <ChevronRight
                            className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 ${
                              active ? 'text-[#B86B43]' : 'text-[#556272]'
                            }`}
                          />
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>
              </div>

              <div className="mt-8 border-t border-[#12263F]/12 pt-6">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.985 }}
                  onClick={() => {
                    setDrawerOpen(false);
                    openCvModal();
                  }}
                  className="flex w-full items-center justify-center gap-2 bg-[#12263F] px-5 py-3 text-sm font-medium text-[#F4F6F9] hover:bg-[#98522E] transition-colors cursor-pointer"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Preview &amp; Download CV</span>
                </motion.button>
                <p className="mt-3 text-center text-xs text-[#556272]">
                  {profileData.primaryInstitution} · Pune
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
