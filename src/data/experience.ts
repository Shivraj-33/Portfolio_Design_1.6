export interface LeadershipRole {
  id: string;
  position: string;
  organization: string;
  location: string;
  duration: string;
  responsibilities: string[];
  contributions: string[];
}

export interface ScholarGuidanceItem {
  id: string;
  scholarName: string;
  topic: string;
  researchArea: string;
  university: string;
  status: 'Completed' | 'Ongoing';
  yearOrStage: string;
}

export const leadershipExperience: LeadershipRole[] = [
  {
    id: 'nimg-director',
    position: 'Director & Chairperson, Institutional Quality Council',
    organization: 'National Institute of Management & Governance (NIMG)',
    location: 'Pune, Maharashtra',
    duration: '2016 – Present',
    responsibilities: [
      'Academic and executive head overseeing postgraduate management programs, faculty governance, and strategic institutional growth.',
      'Chairing the Institutional Quality Council to drive accreditation benchmarking, curriculum innovation, and outcome assessment.',
      'Cultivating industry-academia research partnerships, executive education, and placement readiness.',
    ],
    contributions: [
      'Led the institute to top-tier institutional accreditation grade renewal.',
      'Expanded peer-reviewed faculty publications by 3x across five academic cycles.',
    ],
  },
  {
    id: 'phd-guide-chair',
    position: 'Approved Ph.D. Research Guide & Doctoral Selection Chair',
    organization: 'University Faculty of Commerce & Management',
    location: 'Pune Region',
    duration: '2011 – Present',
    responsibilities: [
      'Supervising doctoral scholars across Banking & Finance, Accountancy, Financial Management, and Foreign Trade.',
      'Chairing university-level Ph.D. admission interviews, Research Advisory Committees (RAC), and pre-submission viva panels.',
      'Serving as Subject Expert, Paper Setter, and Moderator for postgraduate commerce examinations.',
    ],
    contributions: [
      'Guided 8 awarded Ph.D. scholars with 4 ongoing doctoral dissertations.',
      'Established structured research methodology colloquia for doctoral candidates.',
    ],
  },
  {
    id: 'hod-finance',
    position: 'Professor & Head, Department of Finance',
    organization: 'School of Business & Economic Studies',
    location: 'Pune, Maharashtra',
    duration: '2006 – 2016',
    responsibilities: [
      'Directed postgraduate instruction in Corporate Financial Management, Direct Taxation, and Accounting for Business Decisions.',
      'Managed departmental accreditation files, academic timetables, and annual national finance symposia.',
    ],
    contributions: [
      'Authored four core university syllabus textbooks during departmental tenure.',
      'Mentored over 1,400 postgraduate finance students into corporate and academic careers.',
    ],
  },
];

export const phdGuidanceRecords: ScholarGuidanceItem[] = [
  {
    id: 'scholar-1',
    scholarName: 'Dr. Sneha Kulkarni',
    topic: 'Empirical Analysis of Financial Literacy and Retail Wealth-Tech Adoption in Urban India',
    researchArea: 'Banking & Finance',
    university: 'Faculty of Commerce & Management',
    status: 'Completed',
    yearOrStage: 'Awarded 2022',
  },
  {
    id: 'scholar-2',
    scholarName: 'Dr. Rajeshwar Patil',
    topic: 'Liquidity Dynamics and Regulatory Governance in the Indian Corporate Bond Market',
    researchArea: 'Financial Management',
    university: 'Faculty of Commerce & Management',
    status: 'Completed',
    yearOrStage: 'Awarded 2020',
  },
  {
    id: 'scholar-3',
    scholarName: 'Ms. Ananya Deshpande',
    topic: 'ESG Capital Allocation and Long-Term Performance of Scheduled Commercial Banks',
    researchArea: 'Banking & Finance',
    university: 'Faculty of Commerce & Management',
    status: 'Ongoing',
    yearOrStage: 'Thesis Drafting · Est. 2026',
  },
  {
    id: 'scholar-4',
    scholarName: 'Mr. Vikramaditya Joshi',
    topic: 'Direct Tax Compliance Automation and Working Capital Efficiency in Manufacturing MSMEs',
    researchArea: 'Accountancy & Taxation',
    university: 'Faculty of Commerce & Management',
    status: 'Ongoing',
    yearOrStage: 'Data Analysis · Est. 2027',
  },
];
