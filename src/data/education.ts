export interface EducationItem {
  id: string;
  degree: string;
  specialization: string;
  institution: string;
  period: string;
  description: string;
  milestones: string[];
}

export interface DevelopmentItem {
  id: string;
  title: string;
  body: string;
  category: string;
}

export const educationTimeline: EducationItem[] = [
  {
    id: 'phd',
    degree: 'Doctor of Philosophy (Ph.D.)',
    specialization: 'Banking & Finance',
    institution: 'University Faculty of Commerce & Management, Pune',
    period: '2002 – 2006',
    description:
      'Doctoral dissertation investigating capital adequacy norms, non-performing asset risk governance, and institutional lending efficiency across Indian commercial banks.',
    milestones: [
      'Awarded Ph.D. in Banking & Finance (2006)',
      'Recognized as Approved Ph.D. Research Guide in Commerce & Management (2011)',
    ],
  },
  {
    id: 'mphil',
    degree: 'Master of Philosophy (M.Phil.)',
    specialization: 'Commerce & Research Methodology',
    institution: 'Postgraduate Department of Commerce',
    period: '2000 – 2002',
    description:
      'Pre-doctoral training in econometric modeling, quantitative financial research design, and empirical commerce methodology.',
    milestones: [
      'First Class with Distinction in Research Methodology',
      'Published early empirical studies on regional cooperative banking',
    ],
  },
  {
    id: 'mba',
    degree: 'Master of Business Administration (M.B.A.)',
    specialization: 'Financial Management',
    institution: 'Institute of Business & Economic Studies',
    period: '1997 – 1999',
    description:
      'Postgraduate management program integrating corporate valuation, strategic finance, management information systems, and organizational leadership.',
    milestones: [
      'Specialization in Corporate Finance & Investment Analysis',
      'Lead Coordinator for Annual Management Finance Conclave',
    ],
  },
  {
    id: 'mcom',
    degree: 'Master of Commerce (M.Com.)',
    specialization: 'Advanced Accountancy & Taxation',
    institution: 'University Commerce Faculty',
    period: '1995 – 1997',
    description:
      'Graduate specialization in corporate accounting standards, direct taxation frameworks, and financial regulatory structures.',
    milestones: [
      'University Merit Rank in Advanced Accountancy',
    ],
  },
  {
    id: 'bcom',
    degree: 'Bachelor of Commerce (B.Com.)',
    specialization: 'Commerce, Accounting & Economics',
    institution: 'Affiliated College of Commerce',
    period: '1992 – 1995',
    description:
      'Foundational undergraduate studies in financial accounting, mercantile law, macroeconomics, and banking principles.',
    milestones: [
      'Graduated with First Class Honors',
    ],
  },
];

export const professionalDevelopment: DevelopmentItem[] = [
  {
    id: 'accreditation-leadership',
    title: 'Institutional Quality & Accreditation Stewardship',
    body: 'Chairperson of the Institutional Quality Council, leading self-study reporting, outcome-based curriculum audits, and national accreditation readiness cycles.',
    category: 'Accreditation & Quality Assurance',
  },
  {
    id: 'university-examination',
    title: 'Curriculum Design, Moderation & University Evaluation',
    body: 'Serving as Subject Expert, Paper Setter, and Moderator for postgraduate MBA and M.Com. curricula across regional university examination boards.',
    category: 'University Governance',
  },
  {
    id: 'fdp-seminars',
    title: 'Executive Faculty Development & Research Workshops',
    body: 'Convened 18+ Faculty Development Programs (FDPs) focused on quantitative finance modeling, Scopus/ABDC publishing ethics, and doctoral mentorship.',
    category: 'Continuous Academic Development',
  },
];
