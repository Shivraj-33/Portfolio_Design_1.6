import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, ExternalLink, Search, X } from 'lucide-react';
import {
  publicationsCatalog,
  type PublicationCategory,
  type PublicationItem,
} from '../data/publications';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';
import {
  DURATION,
  EASE_EDITORIAL,
  SPRING,
  modalBackdrop,
  modalPanel,
} from '../motion/presets';

interface PublicationListProps {
  isPreview?: boolean;
  limit?: number;
}

const categoryTabs: { label: string; value: 'All' | PublicationCategory }[] = [
  { label: 'All Works', value: 'All' },
  { label: 'Books & Textbooks', value: 'Book' },
  { label: 'Journal Articles', value: 'Journal' },
  { label: 'Conference Papers', value: 'Conference' },
];

function formatApaCitation(pub: PublicationItem): string {
  return `${pub.authors} (${pub.year}). ${pub.title}. ${pub.venue}. ${pub.identifierLabel}: ${pub.identifierValue}.`;
}

function formatBibtexCitation(pub: PublicationItem): string {
  const entryType =
    pub.category === 'Book'
      ? 'book'
      : pub.category === 'Journal'
      ? 'article'
      : 'inproceedings';
  const venueField =
    pub.category === 'Book'
      ? `  publisher = {${pub.venue}},`
      : pub.category === 'Journal'
      ? `  journal = {${pub.venue}},`
      : `  booktitle = {${pub.venue}},`;
  const idField =
    pub.identifierLabel === 'ISBN'
      ? `  isbn = {${pub.identifierValue}}`
      : pub.identifierLabel === 'DOI'
      ? `  doi = {${pub.identifierValue}}`
      : `  note = {${pub.identifierLabel}: ${pub.identifierValue}}`;

  return `@${entryType}{sharma_${pub.year}_${pub.id.replace(/[^a-z0-9]/gi, '_')},\n  author = {${pub.authors}},\n  title = {${pub.title}},\n  year = {${pub.year}},\n${venueField}\n${idField}\n}`;
}

export function PublicationList({ isPreview = false, limit = 4 }: PublicationListProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | PublicationCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePublication, setActivePublication] = useState<PublicationItem | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useBodyScrollLock(Boolean(activePublication));
  useModalFocusTrap(Boolean(activePublication), modalRef);

  useEffect(() => {
    if (!activePublication) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePublication(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePublication]);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const filteredPublications = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = publicationsCatalog.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.authors.toLowerCase().includes(query) ||
        item.venue.toLowerCase().includes(query) ||
        item.identifierValue.toLowerCase().includes(query) ||
        String(item.year).includes(query);
      return matchesCategory && matchesQuery;
    });
    return isPreview ? list.slice(0, limit) : list;
  }, [isPreview, limit, searchQuery, selectedCategory]);

  return (
    <div>
      {!isPreview && (
        <div className="mb-8 flex flex-col gap-4 border-b border-[#12263F]/12 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter publications by category"
            className="flex flex-wrap items-center gap-1 bg-[#E6ECF2] p-1"
          >
            {categoryTabs.map((tab) => {
              const active = selectedCategory === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(tab.value)}
                  className={`relative px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'text-[#F4F6F9]' : 'text-[#556272] hover:text-[#12263F]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pub-filter-pill"
                      transition={SPRING.tab}
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#12263F]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <div className="relative w-full sm:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#556272]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, publisher, ISBN..."
                aria-label="Search publications by title, author, publisher, or ISBN"
                className="w-full border border-[#12263F]/20 bg-white py-2 pl-9 pr-8 text-sm text-[#1A202C] placeholder:text-[#556272]/75 focus:border-[#98522E] focus:outline-none transition-colors"
              />
              <AnimatePresence>
                {searchQuery && (
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: DURATION.micro }}
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#556272] hover:text-[#12263F] cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
            <span className="hidden sm:inline font-mono text-xs text-[#556272] tabular-nums whitespace-nowrap">
              {filteredPublications.length}{' '}
              {filteredPublications.length === 1 ? 'entry' : 'entries'}
            </span>
          </div>
        </div>
      )}

      {filteredPublications.length === 0 ? (
        <motion.div
          initial={{ opacity: 0.5, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION.fast, ease: EASE_EDITORIAL }}
          className="border border-[#12263F]/12 bg-white p-10 text-center"
        >
          <p className="font-serif text-xl text-[#12263F]">
            No publications matched your filter criteria.
          </p>
          <p className="mt-2 text-sm text-[#556272]">
            Clear the search term or select &ldquo;All Works&rdquo; to browse the complete
            archive.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="mt-5 border border-[#12263F] px-4 py-2 text-xs font-medium text-[#12263F] hover:bg-[#12263F] hover:text-[#F4F6F9] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </motion.div>
      ) : (
        <div className="divide-y divide-[#12263F]/12 border-y border-[#12263F]/12 bg-white">
          {filteredPublications.map((pub, idx) => {
            const apaKey = `${pub.id}-apa`;
            const bibKey = `${pub.id}-bib`;
            return (
              <motion.article
                key={pub.id}
                initial={{ opacity: 0.45, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: DURATION.fast,
                  delay: Math.min(idx, 5) * 0.025,
                  ease: EASE_EDITORIAL,
                }}
                className="group relative grid grid-cols-1 gap-4 p-6 transition-colors duration-200 hover:bg-[#FAFBFD] sm:p-7 lg:grid-cols-12 lg:items-center"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 right-0 top-0 h-[1.5px] origin-left scale-x-0 bg-[#B86B43] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />

                <div className="lg:col-span-2">
                  <p className="font-mono text-sm font-medium text-[#98522E] tabular-nums">
                    {pub.year}
                  </p>
                  <p className="mt-0.5 text-xs uppercase tracking-wider text-[#556272]">
                    {pub.category}
                  </p>
                </div>

                <div className="lg:col-span-6">
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#12263F] group-hover:text-[#98522E] transition-colors duration-200">
                    {pub.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#1A202C]/85">{pub.authors}</p>
                  <p className="mt-1.5 text-xs text-[#556272] font-mono tabular-nums">
                    {pub.venue} <span aria-hidden="true">·</span> {pub.identifierLabel}:{' '}
                    {pub.identifierValue}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 lg:col-span-4 lg:justify-end">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleCopy(apaKey, formatApaCitation(pub))}
                    className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      copiedKey === apaKey
                        ? 'border-[#98522E] bg-[#98522E]/8 text-[#98522E]'
                        : 'border-[#12263F]/20 bg-[#FAFBFD] text-[#1A202C] hover:border-[#98522E] hover:text-[#98522E]'
                    }`}
                    title="Copy APA 7th citation"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copiedKey === apaKey ? (
                        <motion.span
                          key="copied"
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.85 }}
                          transition={{ duration: 0.14 }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Check className="h-3.5 w-3.5 text-[#98522E]" aria-hidden="true" />
                          <span>Copied APA</span>
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.85 }}
                          transition={{ duration: 0.14 }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Copy className="h-3.5 w-3.5 text-[#556272]" aria-hidden="true" />
                          <span>APA</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleCopy(bibKey, formatBibtexCitation(pub))}
                    className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      copiedKey === bibKey
                        ? 'border-[#98522E] bg-[#98522E]/8 text-[#98522E]'
                        : 'border-[#12263F]/20 bg-[#FAFBFD] text-[#1A202C] hover:border-[#98522E] hover:text-[#98522E]'
                    }`}
                    title="Copy BibTeX citation"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copiedKey === bibKey ? (
                        <motion.span
                          key="copied"
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.85 }}
                          transition={{ duration: 0.14 }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Check className="h-3.5 w-3.5 text-[#98522E]" aria-hidden="true" />
                          <span>Copied BibTeX</span>
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.85 }}
                          transition={{ duration: 0.14 }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Copy className="h-3.5 w-3.5 text-[#556272]" aria-hidden="true" />
                          <span>BibTeX</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setActivePublication(pub)}
                    className="border border-[#12263F] px-3.5 py-1.5 text-xs font-medium text-[#12263F] hover:bg-[#12263F] hover:text-[#F4F6F9] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Dossier
                  </motion.button>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Publication Dossier Modal */}
      <AnimatePresence>
        {activePublication && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="publication-modal-title"
          >
            <motion.div
              variants={modalBackdrop}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-0 bg-[#0B1829]/65 backdrop-blur-[2px]"
              onClick={() => setActivePublication(null)}
            />
            <motion.div
              ref={modalRef}
              tabIndex={-1}
              variants={modalPanel}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative z-10 w-full max-w-2xl border border-[#12263F]/20 bg-[#F4F6F9] p-6 sm:p-9 shadow-xl max-h-[90vh] overflow-y-auto focus:outline-none"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#12263F]/12 pb-5">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#98522E] tabular-nums">
                    {activePublication.category} · {activePublication.year}
                  </p>
                  <h3
                    id="publication-modal-title"
                    className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#12263F]"
                  >
                    {activePublication.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePublication(null)}
                  aria-label="Close publication details"
                  className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#12263F]/20 text-[#1A202C] hover:bg-[#E6ECF2] transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <dl className="mt-6 grid grid-cols-1 gap-4 border-b border-[#12263F]/12 pb-6 sm:grid-cols-2 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#556272]">Authors</dt>
                  <dd className="mt-1 font-medium text-[#1A202C]">
                    {activePublication.authors}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#556272]">
                    Publisher / Venue
                  </dt>
                  <dd className="mt-1 font-medium text-[#1A202C]">
                    {activePublication.venue}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#556272]">
                    {activePublication.identifierLabel}
                  </dt>
                  <dd className="mt-1 font-mono text-[#98522E] tabular-nums">
                    {activePublication.identifierValue}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#556272]">
                    Publication Status
                  </dt>
                  <dd className="mt-1 text-[#1A202C]">Peer-Reviewed Academic Record</dd>
                </div>
              </dl>

              <div className="mt-6">
                <p className="text-xs uppercase tracking-wider text-[#556272]">
                  Scope &amp; Summary
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#1A202C]/90">
                  {activePublication.abstract}
                </p>
              </div>

              <div className="mt-6 border border-[#12263F]/12 bg-white p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-medium uppercase tracking-wider text-[#556272]">
                    Formatted Citation (APA 7th)
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy('modal-apa', formatApaCitation(activePublication))
                      }
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#98522E] hover:underline cursor-pointer"
                    >
                      {copiedKey === 'modal-apa' ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Copied APA</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy APA</span>
                        </>
                      )}
                    </button>
                    <span className="text-[#556272]/40">|</span>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy('modal-bib', formatBibtexCitation(activePublication))
                      }
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#98522E] hover:underline cursor-pointer"
                    >
                      {copiedKey === 'modal-bib' ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Copied BibTeX</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy BibTeX</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#1A202C]/85">
                  {formatApaCitation(activePublication)}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={activePublication.referenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/ext inline-flex items-center gap-2 bg-[#12263F] px-5 py-2.5 text-xs font-medium text-[#F4F6F9] hover:bg-[#98522E] transition-colors"
                >
                  <span>Open Bibliographic Lookup</span>
                  <ExternalLink
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <button
                  type="button"
                  onClick={() => setActivePublication(null)}
                  className="border border-[#12263F]/25 px-5 py-2.5 text-xs font-medium text-[#1A202C] hover:bg-white transition-colors cursor-pointer"
                >
                  Close Dossier
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
