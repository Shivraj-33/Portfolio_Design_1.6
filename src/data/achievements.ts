export interface AchievementItem {
  id: string;
  title: string;
  institution: string;
  year: string;
  category: 'Recognition' | 'Governance' | 'Membership' | 'Certification';
  description: string;
  certificateCode: string;
  conferralLocation: string;
  citationText: string;
  sealLabel: string;
}

export const achievementsList: AchievementItem[] = [
  {
    id: 'distinguished-educator-2024',
    title: 'Distinguished Academic Leader & Educator Award',
    institution: 'National Council for Management Education',
    year: '2024',
    category: 'Recognition',
    description:
      'Conferred in recognition of over two decades of contributions to postgraduate finance education, institutional governance, and scholarly publishing.',
    certificateCode: 'NCME-FEL-2024-018',
    conferralLocation: 'New Delhi, India',
    citationText:
      'Be it known that Prof. (Dr.) Arvind K. Sharma is hereby honored with the Distinguished Academic Leader & Educator Award for exemplary institutional stewardship, curricular innovation in Banking & Finance, and enduring mentorship of doctoral scholars.',
    sealLabel: 'Academic Leadership Laureate',
  },
  {
    id: 'quality-chair-2022',
    title: 'Accreditation Excellence & Quality Stewardship Citation',
    institution: 'Higher Education Quality Forum, Maharashtra',
    year: '2022',
    category: 'Governance',
    description:
      'Honored for leading institutional quality assurance reforms, outcome-based curriculum mapping, and successful national accreditation renewal.',
    certificateCode: 'HEQF-QAC-2022-104',
    conferralLocation: 'Pune, Maharashtra',
    citationText:
      'Awarded in appreciation of visionary leadership as Chairperson of the Institutional Quality Council, establishing rigorous outcome-based assessment standards and elevating institutional research capacity.',
    sealLabel: 'Quality Governance Citation',
  },
  {
    id: 'phd-guide-recognition',
    title: 'Approved Ph.D. Research Guide & Doctoral Committee Chair',
    institution: 'University Faculty of Commerce & Management',
    year: '2011 – Present',
    category: 'Governance',
    description:
      'University-authorized doctoral research supervisor across Banking & Finance, Accountancy, Financial Management, and Foreign Trade.',
    certificateCode: 'UFCM-PHD-2011-442',
    conferralLocation: 'Pune University Campus',
    citationText:
      'Officially empanelled by the Board of Research Studies as an Approved Doctoral Research Guide authorized to supervise Ph.D. candidates and chair Research Advisory Committees across Commerce and Management disciplines.',
    sealLabel: 'Doctoral Supervision Charter',
  },
  {
    id: 'best-research-paper-2021',
    title: 'Best Research Paper — Corporate Debt & Capital Markets',
    institution: 'All-India Commerce & Finance Symposium',
    year: '2021',
    category: 'Recognition',
    description:
      'Awarded for empirical analysis of secondary market liquidity and institutional risk pricing in emerging corporate bond ecosystems.',
    certificateCode: 'AICFS-BRP-2021-073',
    conferralLocation: 'Mumbai, Maharashtra',
    citationText:
      'Presented for the highest-ranked empirical paper in the Corporate Finance track, demonstrating analytical rigor in secondary debt market depth and institutional regulatory architecture.',
    sealLabel: 'Best Paper Distinction',
  },
  {
    id: 'editorial-board-fellow',
    title: 'Senior Editorial Advisory Board Member',
    institution: 'Journal of Asian Banking & Financial Studies',
    year: '2019 – Present',
    category: 'Membership',
    description:
      'Serving as peer-review editor and thematic advisor for double-blind reviewed manuscripts in banking regulation and corporate finance.',
    certificateCode: 'JABFS-EAB-2019-029',
    conferralLocation: 'International Editorial Council',
    citationText:
      'Appointed to the Senior Editorial Advisory Board in recognition of sustained peer-review scholarship, methodological integrity, and editorial guidance in Asian banking and financial studies.',
    sealLabel: 'Editorial Board Warrant',
  },
  {
    id: 'life-member-commerce',
    title: 'Life Fellow — Indian Commerce & Management Association',
    institution: 'National Academic Fellowship Registry',
    year: '2014 – Present',
    category: 'Membership',
    description:
      'Active life fellow contributing to national curriculum modernization panels and annual commerce conferences.',
    certificateCode: 'ICMA-LF-2014-889',
    conferralLocation: 'National Registry, India',
    citationText:
      'Admitted as a Life Fellow of the Association in recognition of senior academic standing, published commerce textbooks, and service to university-level curriculum advancement.',
    sealLabel: 'Life Fellowship Certificate',
  },
];
