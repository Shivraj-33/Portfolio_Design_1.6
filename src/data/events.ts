export type EventCategory =
  | 'All'
  | 'Conferences'
  | 'Seminars & FDPs'
  | 'Publications'
  | 'Institutional Events';

export interface AcademicEventItem {
  id: string;
  title: string;
  category: Exclude<EventCategory, 'All'>;
  dateLabel: string;
  location: string;
  caption: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
}

export const academicEvents: AcademicEventItem[] = [
  {
    id: 'symposium-leadership',
    title: 'National Symposium on Management Education & Accreditation',
    category: 'Conferences',
    dateLabel: 'November 2024',
    location: 'NIMG Auditorium, Pune',
    caption: 'Fig. 01 — Executive convocation auditorium prepared for the annual leadership keynote.',
    description:
      'Keynote address examining institutional quality benchmarking, outcome-based MBA pedagogy, and university governance.',
    imageUrl: '/src/assets/images/symposium_lecture_hall_1796142247054.jpg',
    imageAlt: 'University management institute auditorium prepared for an academic symposium',
  },
  {
    id: 'finance-archive',
    title: 'Doctoral Research Methodology & Finance Colloquium',
    category: 'Seminars & FDPs',
    dateLabel: 'August 2024',
    location: 'Postgraduate Research Center, Pune',
    caption: 'Fig. 02 — Commerce and finance reference reading room hosting doctoral colloquia.',
    description:
      'Three-day intensive faculty and doctoral workshop covering econometric modeling, literature synthesis, and publication ethics.',
    imageUrl: '/src/assets/images/academic_library_archive_1796142246102.jpg',
    imageAlt: 'Classical university finance and commerce library reading room',
  },
  {
    id: 'textbook-launch',
    title: 'Release of Corporate Financial Governance & Capital Markets',
    category: 'Publications',
    dateLabel: 'December 2023',
    location: 'Academic Press India Forum',
    caption: 'Fig. 03 — Hardcover finance and governance curriculum volumes.',
    description:
      'Formal academic release of the eighth graduate textbook covering capital markets, corporate governance, and regulatory frameworks.',
    imageUrl: '/src/assets/images/scholarly_textbooks_collection_1796142247414.jpg',
    imageAlt: 'Stacked hardcover academic finance and economics textbooks on travertine surface',
  },
  {
    id: 'senate-roundtable',
    title: 'Academic Senate & Quality Council Annual Review',
    category: 'Institutional Events',
    dateLabel: 'March 2024',
    location: 'NIMG Senate Boardroom, Pune',
    caption: 'Fig. 04 — Executive boardroom setting for institutional policy and curriculum moderation.',
    description:
      'Annual governance roundtable reviewing postgraduate syllabus modernization, doctoral progress, and industry advisory feedback.',
    imageUrl: '/src/assets/images/faculty_seminar_roundtable_1796142247515.jpg',
    imageAlt: 'Executive university senate boardroom and seminar table',
  },
];
