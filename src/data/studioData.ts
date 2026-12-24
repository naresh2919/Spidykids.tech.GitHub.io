export const STUDIO_ASSETS = {
  logo: '/src/assets/images/spidy_kids_logo_1798095687885.jpg',
  heroCore: '/src/assets/images/hero_obsidian_core_1798095688115.jpg',
  cosmicPortfolio: '/src/assets/images/cosmic_portfolio_stage_1798095690817.jpg',
  studentKit: '/src/assets/images/student_project_3d_1798095688736.jpg',
  businessCloud: '/src/assets/images/business_cloud_3d_1798095689718.jpg',
} as const;

export const STUDIO_CONTACT = {
  whatsappNumber: '916379376791',
  phoneDisplay: '+91 63793 76791',
  phoneHref: 'tel:+916379376791',
  whatsappHref: 'https://wa.me/916379376791',
  email: 'nareshkrishnan2919@gmail.com',
  instagramHandle: '@_ls_nareshkrishnan_2919_su__',
  instagramHref: 'https://instagram.com/_ls_nareshkrishnan_2919_su__',
  portfolioUrl: 'https://naresh2919.github.io/',
  portfolioLabel: 'naresh2919.github.io',
} as const;

export const STUDENT_DEPARTMENTS = [
  'CSE',
  'IT',
  'CSD',
  'AIML',
  'ECE',
  'EEE',
  'MECH',
  'CIVIL',
  'BCA & MCA',
  'Other',
] as const;

export const STUDENT_PROJECT_TYPES = [
  'Mini project',
  'Final year project',
] as const;

export const CLIENT_BUILD_TYPES = [
  {label: 'Website', value: 'Landing page / website'},
  {label: 'Full-stack app', value: 'Full-stack app'},
  {label: 'Internal tool', value: 'Internal tool'},
  {label: 'MVP / startup', value: 'MVP / startup build'},
  {label: 'Other', value: 'Other'},
] as const;

export const CLIENT_BUDGET_RANGES = [
  {label: 'Under ₹10k', value: 'Under ₹10,000'},
  {label: '₹10k–25k', value: '₹10,000–₹25,000'},
  {label: '₹25k+', value: '₹25,000+'},
  {label: 'Not sure yet', value: 'Not sure yet'},
] as const;

export type TicketStatus = 'in-progress' | 'review' | 'shipped';
export type TicketAudience = 'student' | 'client';

export interface ProjectTicket {
  id: string;
  status: TicketStatus;
  statusLabel?: string;
  audience: TicketAudience;
  title: string;
  summary: string;
  tags: string[];
  timeline: string;
  deliverables: string[];
  scopeDetails: string;
  suggestedType: string;
}

export const BOARD_TICKETS: ProjectTicket[] = [
  {
    id: 'ZV-021',
    status: 'in-progress',
    audience: 'client',
    title: 'Inventory tracker',
    summary: 'Flask + MongoDB app for a retail client.',
    tags: ['Flask', 'MongoDB'],
    timeline: '3 week sprint',
    deliverables: [
      'REST API & MongoDB stock schema',
      'Low-stock alerts & daily CSV export',
      'Role-based admin dashboard',
    ],
    scopeDetails:
      'Built for a local Madurai retailer replacing manual spreadsheet counts with barcode-friendly stock entry, supplier tracking, and fast sales reconciliation.',
    suggestedType: 'Internal tool',
  },
  {
    id: 'ZV-022',
    status: 'in-progress',
    audience: 'student',
    title: 'Final year ML project',
    summary: 'Prediction model + IEEE report, CSE final year.',
    tags: ['Python', 'ML'],
    timeline: '2–3 weeks',
    deliverables: [
      'Cleaned dataset & training notebook',
      'Interactive web demo frontend',
      'IEEE paper draft, report & viva PPT',
    ],
    scopeDetails:
      'End-to-end machine learning pipeline with comparative accuracy charts, reproducible training script, and walkthrough session so the team can defend every step.',
    suggestedType: 'Final year project',
  },
  {
    id: 'ZV-019',
    status: 'review',
    audience: 'client',
    title: 'Business landing page',
    summary: 'Marketing site + contact flow for a local business.',
    tags: ['Frontend'],
    timeline: '1 week turnaround',
    deliverables: [
      'Responsive landing page & SEO metadata',
      'Direct WhatsApp & email lead flow',
      'Hosting setup & domain handover',
    ],
    scopeDetails:
      'Fast-loading single-page showcase tailored for mobile-first local customers, featuring service highlights, pricing transparency, and instant inquiry routing.',
    suggestedType: 'Landing page / website',
  },
  {
    id: 'ZV-014',
    status: 'shipped',
    statusLabel: 'DELIVERED',
    audience: 'student',
    title: 'Mini project — attendance system',
    summary: 'Java + SQL, delivered a week ahead of submission.',
    tags: ['Java', 'SQL'],
    timeline: 'Delivered in 10 days',
    deliverables: [
      'Normalized MySQL database schema',
      'Staff & student attendance portal',
      'Source code, ER diagram & project doc',
    ],
    scopeDetails:
      'Complete academic mini project featuring class-wise roll entry, monthly percentage reporting, and PDF export, shipped with clear code comments and setup notes.',
    suggestedType: 'Mini project',
  },
  {
    id: 'ZV-011',
    status: 'shipped',
    statusLabel: 'DELIVERED',
    audience: 'client',
    title: 'Logistics quote tool',
    summary: 'Internal quoting tool for a logistics client.',
    tags: ['AWS'],
    timeline: 'Delivered in 4 weeks',
    deliverables: [
      'Route & weight rate calculator engine',
      'AWS cloud deployment & SSL setup',
      'Branded PDF quote generation',
    ],
    scopeDetails:
      'Replaces back-and-forth phone calculations with a fast internal estimator hosted on AWS, letting dispatch teams issue accurate customer quotes in seconds.',
    suggestedType: 'Internal tool',
  },
];

export const BOARD_COLUMNS: {
  id: TicketStatus;
  title: string;
  accentClass: string;
}[] = [
  {id: 'in-progress', title: 'IN PROGRESS', accentClass: 'text-accent-crimson'},
  {id: 'review', title: 'REVIEW', accentClass: 'text-dark-secondary'},
  {id: 'shipped', title: 'SHIPPED', accentClass: 'text-dark-on-surface'},
];

export function buildWhatsAppUrl(lines: string[]): string {
  return `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    lines.join('\n'),
  )}`;
}
