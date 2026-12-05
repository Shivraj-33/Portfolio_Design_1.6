export type PublicationCategory = 'Book' | 'Journal' | 'Conference';

export interface PublicationItem {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  category: PublicationCategory;
  identifierLabel: string;
  identifierValue: string;
  abstract: string;
  referenceUrl: string;
}

export const publicationsCatalog: PublicationItem[] = [
  {
    id: 'corp-governance-2023',
    title: 'Corporate Financial Governance & Capital Markets',
    authors: 'Prof. (Dr.) A. K. Sharma, Dr. M. R. Joshi',
    venue: 'Academic Press India',
    year: 2023,
    category: 'Book',
    identifierLabel: 'ISBN',
    identifierValue: '978-93-81420-11-4',
    abstract:
      'Comprehensive graduate volume examining institutional capital allocation, board financial oversight, SEBI disclosure mandates, and corporate debt structuring.',
    referenceUrl: 'https://scholar.google.com',
  },
  {
    id: 'direct-taxation-2021',
    title: 'Direct Taxation & Regulatory Practice',
    authors: 'Prof. (Dr.) A. K. Sharma, Prof. S. K. Deshpande',
    venue: 'National Management Publishers',
    year: 2021,
    category: 'Book',
    identifierLabel: 'ISBN',
    identifierValue: '978-93-81420-08-4',
    abstract:
      'Structured postgraduate textbook detailing Indian direct tax statutes, corporate tax planning, capital gains computation, and statutory assessment frameworks.',
    referenceUrl: 'https://scholar.google.com',
  },
  {
    id: 'financial-management-2019',
    title: 'Financial Management: Theory & Case Applications',
    authors: 'Prof. (Dr.) A. K. Sharma',
    venue: 'Commerce Horizon Press',
    year: 2019,
    category: 'Book',
    identifierLabel: 'ISBN',
    identifierValue: '978-93-81420-04-6',
    abstract:
      'Core MBA textbook bridging discounted cash flow valuation, cost of capital modeling, dividend policy, and working capital optimization.',
    referenceUrl: 'https://scholar.google.com',
  },
  {
    id: 'accounting-decisions-2017',
    title: 'Accounting for Executive Decisions',
    authors: 'Prof. (Dr.) A. K. Sharma, Dr. R. N. Kulkarni',
    venue: 'Commerce Horizon Press',
    year: 2017,
    category: 'Book',
    identifierLabel: 'ISBN',
    identifierValue: '978-93-81420-01-5',
    abstract:
      'Managerial accounting reference linking financial statement diagnostics, marginal costing, variance analysis, and strategic budgeting.',
    referenceUrl: 'https://scholar.google.com',
  },
  {
    id: 'mis-2016',
    title: 'Management Information Systems for Financial Enterprises',
    authors: 'Prof. (Dr.) A. K. Sharma, Dr. P. V. Gokhale',
    venue: 'Academic Press India',
    year: 2016,
    category: 'Book',
    identifierLabel: 'ISBN',
    identifierValue: '978-93-81420-00-8',
    abstract:
      'Explores enterprise resource architecture, banking decision-support systems, and digital audit controls across modern institutions.',
    referenceUrl: 'https://scholar.google.com',
  },
  {
    id: 'journal-wealth-tech-2024',
    title: 'Financial Literacy, Wealth-Tech Innovations, and Retirement Savings Behavior Among Young Professionals',
    authors: 'Prof. (Dr.) A. K. Sharma, Dr. S. Kulkarni',
    venue: 'Journal of Asian Banking & Financial Studies',
    year: 2024,
    category: 'Journal',
    identifierLabel: 'DOI',
    identifierValue: '10.1000/jabfs.2024.0412',
    abstract:
      'Empirical survey of 640 early-career professionals assessing how digital advisory platforms and financial literacy influence long-term retirement allocation.',
    referenceUrl: 'https://scholar.google.com',
  },
  {
    id: 'journal-corporate-bonds-2022',
    title: 'Structural Evolution and Liquidity Dynamics of Corporate Bond Markets in Emerging Economies',
    authors: 'Prof. (Dr.) A. K. Sharma, Dr. R. Patil',
    venue: 'International Review of Financial Governance',
    year: 2022,
    category: 'Journal',
    identifierLabel: 'DOI',
    identifierValue: '10.1000/irfg.2022.0198',
    abstract:
      'Analyzes institutional debt issuance, secondary market depth, and regulatory reforms supporting fixed-income resilience.',
    referenceUrl: 'https://scholar.google.com',
  },
  {
    id: 'conf-naac-outcomes-2023',
    title: 'Outcome-Based Management Education and Institutional Quality Benchmarking',
    authors: 'Prof. (Dr.) Arvind K. Sharma',
    venue: 'National Conference on Higher Education Governance, Pune',
    year: 2023,
    category: 'Conference',
    identifierLabel: 'Proceedings',
    identifierValue: 'NCHEG-2023-07',
    abstract:
      'Presents an operational framework connecting accreditation indicators, faculty research productivity, and graduate employability.',
    referenceUrl: 'https://scholar.google.com',
  },
];
