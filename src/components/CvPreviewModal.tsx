import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { profileData } from '../data/profile';
import { educationTimeline } from '../data/education';
import { leadershipExperience, phdGuidanceRecords } from '../data/experience';
import { publicationsCatalog } from '../data/publications';

interface CvModalContextValue {
  openCvModal: () => void;
  closeCvModal: () => void;
}

const CvModalContext = createContext<CvModalContextValue | null>(null);

export function useCvModal(): CvModalContextValue {
  const ctx = useContext(CvModalContext);
  if (!ctx) {
    throw new Error('useCvModal must be used inside CvModalProvider');
  }
  return ctx;
}

export function CvModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openCvModal = () => setIsOpen(true);
  const closeCvModal = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handlePrint = () => {
    document.body.classList.add('printing-cv');
    window.print();
    setTimeout(() => {
      document.body.classList.remove('printing-cv');
    }, 300);
  };

  return (
    <CvModalContext.Provider value={{ openCvModal, closeCvModal }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
        >
          <div
            className="fixed inset-0 bg-[#0B1829]/70 backdrop-blur-[1px]"
            onClick={closeCvModal}
          />

          <div className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col border border-[#12263F]/20 bg-[#F4F6F9] shadow-2xl">
            {/* Modal Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#12263F]/15 bg-white px-5 py-4 sm:px-8">
              <div>
                <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#98522E]">
                  Quick-Print Dossier
                </p>
                <h2
                  id="cv-modal-title"
                  className="font-serif text-xl sm:text-2xl font-semibold text-[#12263F]"
                >
                  Academic Curriculum Vitae
                </h2>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 bg-[#12263F] px-4 py-2 text-xs font-medium text-[#F4F6F9] hover:bg-[#98522E] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Print / Save PDF</span>
                </button>
                <a
                  href="/api/cv"
                  download
                  className="inline-flex items-center gap-2 border border-[#12263F]/30 bg-[#F4F6F9] px-4 py-2 text-xs font-medium text-[#12263F] hover:bg-[#E6ECF2] transition-colors whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5 text-[#98522E]" aria-hidden="true" />
                  <span>Download HTML</span>
                </a>
                <button
                  type="button"
                  onClick={closeCvModal}
                  aria-label="Close Curriculum Vitae preview"
                  className="flex h-9 w-9 items-center justify-center border border-[#12263F]/20 text-[#1A202C] hover:bg-[#E6ECF2] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Printable CV Document Sheet */}
            <div className="overflow-y-auto p-5 sm:p-8">
              <article
                id="cv-print-sheet"
                className="mx-auto max-w-3xl border border-[#12263F]/15 bg-white p-7 sm:p-11 text-[#1A202C]"
              >
                <header className="border-b-2 border-[#12263F] pb-5">
                  <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#98522E]">
                    Curriculum Vitae · Academic Leadership Profile
                  </p>
                  <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#12263F]">
                    {profileData.fullName}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#1D3554]">
                    {profileData.primaryDesignation} — {profileData.primaryInstitution}
                  </p>
                  <p className="mt-1 text-xs text-[#556272]">
                    {profileData.institutionLocation} · {profileData.contact.officialEmail.value} ·{' '}
                    {profileData.contact.officePhone.value}
                  </p>
                </header>

                <section className="mt-6">
                  <h4 className="border-b border-[#12263F]/15 pb-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#12263F]">
                    Academic Qualifications
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm">
                    {educationTimeline.map((edu) => (
                      <li key={edu.id} className="flex flex-wrap justify-between gap-2">
                        <span>
                          <strong className="text-[#12263F]">{edu.degree}</strong> ({edu.specialization}) —{' '}
                          <span className="text-[#556272]">{edu.institution}</span>
                        </span>
                        <span className="font-mono text-xs text-[#98522E] tabular-nums">
                          {edu.period}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="mt-7">
                  <h4 className="border-b border-[#12263F]/15 pb-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#12263F]">
                    Institutional Leadership &amp; Experience
                  </h4>
                  <div className="mt-3 space-y-4 text-sm">
                    {leadershipExperience.map((role) => (
                      <div key={role.id}>
                        <div className="flex flex-wrap justify-between gap-2">
                          <strong className="text-[#12263F]">{role.position}</strong>
                          <span className="font-mono text-xs text-[#98522E] tabular-nums">
                            {role.duration}
                          </span>
                        </div>
                        <p className="text-xs text-[#556272]">
                          {role.organization} · {role.location}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="mt-7">
                  <h4 className="border-b border-[#12263F]/15 pb-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#12263F]">
                    Selected Publications
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm">
                    {publicationsCatalog.slice(0, 5).map((pub) => (
                      <li key={pub.id}>
                        <em className="font-medium text-[#12263F]">{pub.title}</em> ({pub.year}) —{' '}
                        {pub.authors} · {pub.venue} ·{' '}
                        <span className="font-mono text-xs text-[#556272] tabular-nums">
                          {pub.identifierLabel}: {pub.identifierValue}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="mt-7">
                  <h4 className="border-b border-[#12263F]/15 pb-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#12263F]">
                    Doctoral Research Supervision
                  </h4>
                  <ul className="mt-3 space-y-1.5 text-sm">
                    {phdGuidanceRecords.map((scholar) => (
                      <li key={scholar.id} className="flex flex-wrap justify-between gap-2">
                        <span>
                          <strong className="text-[#12263F]">{scholar.scholarName}</strong> —{' '}
                          <span className="text-[#556272]">{scholar.topic}</span>
                        </span>
                        <span className="font-mono text-xs text-[#98522E] tabular-nums">
                          {scholar.status} · {scholar.yearOrStage}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              </article>
            </div>
          </div>
        </div>
      )}
    </CvModalContext.Provider>
  );
}
