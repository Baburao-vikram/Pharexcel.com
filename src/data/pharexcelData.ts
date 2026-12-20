export type ServiceCategory =
  | 'all'
  | 'clinical'
  | 'regulatory'
  | 'toxicology'
  | 'quality'
  | 'market-access'
  | 'evidence-training';

export type RegulatoryRegion =
  | 'all'
  | 'india'
  | 'north-america'
  | 'europe'
  | 'global-export';

export interface ServiceOffering {
  id: string;
  index: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
  standards: string[];
  sectors: string[];
  featured?: boolean;
}

export interface IndustrySector {
  id: string;
  name: string;
  shortDesc: string;
  scope: string[];
  imageUrl?: string;
  imageAlt?: string;
  visualCode: string;
  relatedCategory: Exclude<ServiceCategory, 'all'>;
}

export interface RegulatoryAuthority {
  id: string;
  acronym: string;
  fullName: string;
  region: Exclude<RegulatoryRegion, 'all'>;
  regionLabel: string;
  jurisdiction: string;
  scope: string;
  pathways: string[];
}

export interface CompanyPillar {
  id: 'mission' | 'vision' | 'quality' | 'strategy';
  label: string;
  heading: string;
  points: string[];
}

export const ASSETS = {
  logo: '/src/assets/images/pharexcel_logo.jpg',
  heroLab: '/src/assets/images/hero_clinical_lab_1797754486791.jpg',
  pharmaResearch: '/src/assets/images/sector_pharma_research_1797754486504.jpg',
  medicalDevices: '/src/assets/images/sector_medical_devices_1797754487191.jpg',
  botanicalNutra: '/src/assets/images/sector_botanical_nutra_1797754488470.jpg',
  aboutStudio: '/src/assets/images/about_bangalore_studio_1797754486909.jpg',
};

export type AppRoute =
  | '/'
  | '/about'
  | '/leadership'
  | '/services'
  | '/industries'
  | '/market-access'
  | '/contact';

export interface NavItem {
  label: string;
  path: AppRoute;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Industries', path: '/industries' },
  { label: 'Market Access', path: '/market-access' },
  { label: 'Contact Us', path: '/contact' },
];

export const COMPANY_INFO = {
  name: 'Pharexcel Consulting',
  legalName: 'Pharexcel Consulting Private Limited',
  foundedYear: 2017,
  location: 'Bengaluru, Karnataka, India',
  phone: '+91-9878551428',
  primaryEmail: 'info@pharexcelconsulting.com',
  secondaryEmail: 'pharexcelconsulting@gmail.com',
  website: 'www.pharexcelconsulting.com',
  websiteUrl: 'https://www.pharexcelconsulting.com',
  facebookUrl: 'https://www.facebook.com/pharexcelconsulting',
  linkedinUrl: 'https://www.linkedin.com/company/13678879/',
};

export const SERVICE_CATEGORIES: Array<{ id: ServiceCategory; label: string }> = [
  { id: 'all', label: 'All Services' },
  { id: 'clinical', label: 'Clinical & Pre-Clinical' },
  { id: 'regulatory', label: 'Regulatory Affairs' },
  { id: 'toxicology', label: 'Toxicology & PDE' },
  { id: 'quality', label: 'Quality Systems' },
  { id: 'market-access', label: 'Market Access' },
  { id: 'evidence-training', label: 'Evidence & Training' },
];

export const SERVICES: ServiceOffering[] = [
  {
    id: 'clinical-research',
    index: '01',
    category: 'clinical',
    categoryLabel: 'Clinical & Pre-Clinical',
    title: 'Clinical Research & Project Management',
    summary:
      'End-to-end trial design, execution, pharmacology, pharmacovigilance, and sponsor-aligned clinical program management.',
    description:
      'We manage complex clinical development programs across biologics, small molecules, medical devices, and nutraceuticals—executed strictly in accordance with ICH-GCP guidelines within agreed timelines and budgets.',
    deliverables: [
      'Pharmacology studies and protocol development',
      'Clinical trial conduct and multi-site project management',
      'Pharmacovigilance and safety monitoring frameworks',
      'Medical device clinical evaluation and investigation support',
      'Accurate, reliable, audit-ready clinical data management',
    ],
    standards: ['ICH-GCP', 'Schedule Y / NDCT', 'ISO 14155'],
    sectors: ['Pharmaceuticals', 'Medical Devices', 'Nutraceuticals'],
    featured: true,
  },
  {
    id: 'regulatory-affairs',
    index: '02',
    category: 'regulatory',
    categoryLabel: 'Regulatory Affairs',
    title: 'Drug & Food Regulatory Affairs',
    summary:
      'Complete dossier authoring, electronic submission management, and manufacturing or import licensing across authorities.',
    description:
      'Our regulatory scientists translate complex product data into compliant submissions for pharmaceuticals, food products, cosmetics, and herbal substances—reducing review friction and accelerating approvals.',
    deliverables: [
      'Dossier preparation (CTD, eCTD, and technical files)',
      'Dossier submission and authority query management',
      'Manufacturing, import, and product licensing support',
      'Food regulatory affairs and FSSAI registration pathways',
      'Cosmetics registration and pharma export documentation',
    ],
    standards: ['CDSCO', 'USFDA', 'EMA', 'FSSAI'],
    sectors: ['Pharmaceuticals', 'Food & Nutraceuticals', 'Cosmetics', 'Herbal & AYUSH'],
  },
  {
    id: 'toxicology-pde',
    index: '03',
    category: 'toxicology',
    categoryLabel: 'Toxicology & PDE',
    title: 'Toxicology Services & PDE Monographs',
    summary:
      'Health-based exposure limit reports, ISO 10993 biological evaluation reports, and regulated toxicity study conduct.',
    description:
      'Authored since our founding in 2017, our Permitted Daily Exposure (PDE) and Occupational Exposure Limit (OEL) monographs support shared-facility risk assessments for global pharmaceutical manufacturers.',
    deliverables: [
      'Permitted Daily Exposure (PDE) and OEL monograph authoring',
      'Acute, sub-acute, and chronic toxicity study conduct',
      'Biological Evaluation Reports (BER) per ISO 10993-2018',
      'Pre-clinical toxicological strategy and gap assessment',
    ],
    standards: ['ISO 10993-2018', 'EMA HBEL', 'ICH Q3'],
    sectors: ['Pharmaceuticals', 'Medical Devices', 'Agrochemicals'],
  },
  {
    id: 'quality-systems',
    index: '04',
    category: 'quality',
    categoryLabel: 'Quality Systems',
    title: 'Quality Management & Certifications',
    summary:
      'GMP, GCP, GLP compliance frameworks, audit readiness support, and ISO certification consulting across life sciences and food.',
    description:
      'We embed resilient quality systems directly into manufacturing, packaging, and research workflows so your organization passes domestic and international regulatory inspections with confidence.',
    deliverables: [
      'GMP certification preparation and gap remediation',
      'GCP and GLP compliance verification',
      'Internal and regulatory inspection audit support',
      'ISO 13485:2016 medical device QMS certification',
      'ISO 9001:2015 and ISO 22000 food safety certification support',
    ],
    standards: ['ISO 13485:2016', 'ISO 9001:2015', 'ISO 22000', 'GMP / GCP / GLP'],
    sectors: ['Pharmaceuticals', 'Medical Devices', 'Food & Packaging'],
  },
  {
    id: 'market-access',
    index: '05',
    category: 'market-access',
    categoryLabel: 'Market Access',
    title: 'Global Market Access & Commercial Approvals',
    summary:
      'Cross-border regulatory pathways spanning CE marking, USFDA 510(k), EMA, CDSCO, EFSA, CIB, AYUSH, and export certificates.',
    description:
      'From initial product classification to commercial entry, we coordinate multi-country registrations and Free Sales Certificates so compliant products reach domestic and export markets without unnecessary delays.',
    deliverables: [
      'CE marking technical documentation for European entry',
      'USFDA 510(k) and drug/device clearance consulting',
      'EMA, EFSA, and CDSCO registration strategies',
      'Central Insecticides Board (CIB) & AYUSH approvals',
      'Free Sales Certificates (FSC) and export readiness dossiers',
    ],
    standards: ['CE Marking', 'USFDA 510(k)', 'EMA', 'CDSCO', 'CIB', 'AYUSH'],
    sectors: ['Pharmaceuticals', 'Medical Devices', 'Agrochemicals', 'Herbal & AYUSH'],
  },
  {
    id: 'marketing-evidence',
    index: '06',
    category: 'evidence-training',
    categoryLabel: 'Evidence & Training',
    title: 'Post-Market Evidence & Scientific Publications',
    summary:
      'PMS studies, patient registries, real-world evidence generation, and peer-reviewed manuscript writing support.',
    description:
      'Sustaining market leadership requires credible clinical evidence after launch. Our medical writers and data scientists design observational studies and translate findings into defensible publications.',
    deliverables: [
      'Post-Marketing Surveillance (PMS) studies',
      'Structured patient registry design and management',
      'Real-World Evidence (RWE) study execution and analytics',
      'Scientific manuscript writing and publication support',
    ],
    standards: ['ICH E2E', 'STROBE', 'ICMJE'],
    sectors: ['Pharmaceuticals', 'Medical Devices', 'Nutraceuticals'],
  },
  {
    id: 'preclinical-plant',
    index: '07',
    category: 'clinical',
    categoryLabel: 'Clinical & Pre-Clinical',
    title: 'Pre-Clinical & Plant / Nutraceutical Research',
    summary:
      'Specialized research consulting for botanical extracts, herbal substances, nutraceutical formulations, and agricultural products.',
    description:
      'Bridging traditional botanical knowledge with contemporary scientific rigor, we support safety profiling, efficacy validation, and regulatory positioning for plant-derived and functional nutrition lines.',
    deliverables: [
      'Pre-clinical screening and study coordination',
      'Plant research and herbal formulation evaluation',
      'Nutraceutical safety, claim substantiation, and research',
      'Agriculture and food science testing coordination',
    ],
    standards: ['GLP', 'FSSAI Nutraceuticals', 'AYUSH'],
    sectors: ['Nutraceuticals', 'Herbal & AYUSH', 'Agrochemicals'],
  },
  {
    id: 'capability-training',
    index: '08',
    category: 'evidence-training',
    categoryLabel: 'Evidence & Training',
    title: 'Regulatory & Scientific Capability Training',
    summary:
      'Structured in-person direct knowledge transfer and live virtual training tailored to life-sciences teams.',
    description:
      'Equip internal regulatory, QA, and clinical operations staff with practical, up-to-date proficiency in ICH-GCP execution, dossier compilation, ISO systems, and toxicology risk fundamentals.',
    deliverables: [
      'Direct in-person knowledge workshops for sponsor teams',
      'Virtual training modules for distributed operations',
      'Custom curriculum across GCP, GLP, GMP, and ISO standards',
    ],
    standards: ['ICH-GCP', 'ISO 13485', 'GMP'],
    sectors: ['Pharmaceuticals', 'Medical Devices', 'Food & Nutraceuticals'],
  },
];

export const INDUSTRIES: IndustrySector[] = [
  {
    id: 'pharmaceuticals',
    name: 'Pharmaceuticals & Biologics',
    shortDesc:
      'Small molecules, biologics, and export formulations supported from pre-clinical strategy through clinical trials, PDE monographs, and commercial licensing.',
    scope: ['Clinical Trials', 'PDE / OEL Monographs', 'Dossier Submissions', 'GMP Compliance'],
    imageUrl: ASSETS.pharmaResearch,
    imageAlt: 'Pharmaceutical glass vials and analytical instruments on a cool slate laboratory bench',
    visualCode: 'IND-01',
    relatedCategory: 'clinical',
  },
  {
    id: 'medical-devices',
    name: 'Medical Devices',
    shortDesc:
      'Manufacturing licensing, ISO 13485:2016 QMS setup, ISO 10993-2018 Biological Evaluation Reports, CE marking, and USFDA 510(k) clearance consulting.',
    scope: ['ISO 13485:2016', 'BER (ISO 10993)', 'CE Marking', 'USFDA 510(k)'],
    imageUrl: ASSETS.medicalDevices,
    imageAlt: 'Precision diagnostic instruments and stainless steel medical device components on a white bench',
    visualCode: 'IND-02',
    relatedCategory: 'market-access',
  },
  {
    id: 'nutraceuticals-herbals',
    name: 'Nutraceuticals & Herbal / AYUSH',
    shortDesc:
      'Plant research, formulation safety evaluation, AYUSH compliance, FSSAI nutraceutical approvals, and evidence-backed market positioning.',
    scope: ['Plant Research', 'FSSAI Registration', 'AYUSH Licensing', 'Claim Substantiation'],
    imageUrl: ASSETS.botanicalNutra,
    imageAlt: 'Amber apothecary bottles, herbal extract capsules, and fresh medicinal plant specimens',
    visualCode: 'IND-03',
    relatedCategory: 'clinical',
  },
  {
    id: 'cosmetics',
    name: 'Cosmetics',
    shortDesc:
      'Safety assessments, toxicological evaluations, regulatory dossier filing, and domestic or international product licensing.',
    scope: ['Safety Evaluation', 'Dossier Filing', 'Licensing', 'Export Certificates'],
    visualCode: 'IND-04',
    relatedCategory: 'regulatory',
  },
  {
    id: 'agrochemicals',
    name: 'Agrochemicals & Agriculture',
    shortDesc:
      'Acute, sub-acute, and chronic toxicity study coordination paired with Central Insecticides Board (CIB) regulatory submissions.',
    scope: ['CIB Submissions', 'Toxicity Studies', 'Data Compilation', 'Export Readiness'],
    visualCode: 'IND-05',
    relatedCategory: 'toxicology',
  },
  {
    id: 'food-packaging',
    name: 'Food Manufacturing & Packaging',
    shortDesc:
      'Dedicated food regulatory consulting covering FSSAI registration, ISO 22000 food safety certification, and EFSA compliance guidance.',
    scope: ['FSSAI Compliance', 'ISO 22000', 'EFSA Pathways', 'Quality Audits'],
    visualCode: 'IND-06',
    relatedCategory: 'quality',
  },
];

export const REGULATORY_REGIONS: Array<{ id: RegulatoryRegion; label: string }> = [
  { id: 'all', label: 'All Authorities' },
  { id: 'india', label: 'India' },
  { id: 'europe', label: 'Europe' },
  { id: 'north-america', label: 'United States' },
  { id: 'global-export', label: 'Global Export' },
];

export const REGULATORY_AUTHORITIES: RegulatoryAuthority[] = [
  {
    id: 'cdsco',
    acronym: 'CDSCO',
    fullName: 'Central Drugs Standard Control Organisation',
    region: 'india',
    regionLabel: 'India',
    jurisdiction: 'Pharmaceuticals & Medical Devices',
    scope: 'Clinical trial approvals, manufacturing and import licenses, and drug registration dossiers.',
    pathways: ['Dossier Filing', 'Manufacturing License', 'Import Registration'],
  },
  {
    id: 'fssai',
    acronym: 'FSSAI',
    fullName: 'Food Safety and Standards Authority of India',
    region: 'india',
    regionLabel: 'India',
    jurisdiction: 'Food, Packaging & Nutraceuticals',
    scope: 'Food business licensing, product safety approvals, nutraceutical classification, and packaging support.',
    pathways: ['FSSAI Registration', 'ISO 22000 Support', 'Label & Claim Review'],
  },
  {
    id: 'cib',
    acronym: 'CIB',
    fullName: 'Central Insecticides Board',
    region: 'india',
    regionLabel: 'India',
    jurisdiction: 'Agrochemicals',
    scope: 'Registration dossiers, toxicology data packages, and compliance strategy for agricultural products.',
    pathways: ['Toxicity Data Support', 'Registration Dossier', 'Technical Review'],
  },
  {
    id: 'ayush',
    acronym: 'AYUSH',
    fullName: 'Ayurveda, Yoga, Naturopathy, Unani, Siddha, Sowa-Rigpa & Homoeopathy',
    region: 'india',
    regionLabel: 'India',
    jurisdiction: 'Herbal & Traditional Medicine',
    scope: 'Plant research substantiation, classical and proprietary product licensing, and export readiness.',
    pathways: ['Product Licensing', 'Herbal Safety Review', 'Export Compliance'],
  },
  {
    id: 'usfda',
    acronym: 'USFDA',
    fullName: 'United States Food and Drug Administration',
    region: 'north-america',
    regionLabel: 'United States',
    jurisdiction: 'Drugs, Devices & Nutraceuticals',
    scope: 'FDA 510(k) device consulting, quality readiness, toxicology reports, and compliant submission strategy.',
    pathways: ['FDA 510(k) Support', 'GMP Readiness', 'PDE Risk Reports'],
  },
  {
    id: 'ce-marking',
    acronym: 'CE Mark',
    fullName: 'Conformité Européenne Marking',
    region: 'europe',
    regionLabel: 'Europe',
    jurisdiction: 'Medical Devices',
    scope: 'Technical documentation, ISO 13485:2016 alignment, and ISO 10993 biological evaluation reports.',
    pathways: ['Technical File', 'BER (ISO 10993-2018)', 'ISO 13485 Alignment'],
  },
  {
    id: 'ema',
    acronym: 'EMA',
    fullName: 'European Medicines Agency',
    region: 'europe',
    regionLabel: 'Europe',
    jurisdiction: 'Pharmaceuticals & Biologics',
    scope: 'European dossier guidance, health-based exposure limits (PDE), and post-authorization vigilance.',
    pathways: ['Dossier Strategy', 'PDE / HBEL Monographs', 'Pharmacovigilance'],
  },
  {
    id: 'efsa',
    acronym: 'EFSA',
    fullName: 'European Food Safety Authority',
    region: 'europe',
    regionLabel: 'Europe',
    jurisdiction: 'Food & Nutraceuticals',
    scope: 'Scientific dossier compilation, safety assessment support, and claim substantiation frameworks.',
    pathways: ['Safety Dossiers', 'Ingredient Evaluation', 'Compliance Guidance'],
  },
  {
    id: 'fsc',
    acronym: 'FSC',
    fullName: 'Free Sales Certificates & Pharma Export',
    region: 'global-export',
    regionLabel: 'Global Export',
    jurisdiction: 'Cross-Border Commercialization',
    scope: 'Regulatory documentation required for exporting pharmaceuticals, devices, herbals, and cosmetics.',
    pathways: ['Certificate Coordination', 'Export Dossiers', 'Regulatory Verification'],
  },
];

export const COMPANY_PILLARS: CompanyPillar[] = [
  {
    id: 'mission',
    label: 'Mission',
    heading: 'Building measurable value across clinical and regulatory life cycles.',
    points: [
      'To be the leading clinical research and regulatory consulting firm for life-sciences organizations.',
      'To build durable scientific and commercial value for our clients, partners, and their stakeholders.',
    ],
  },
  {
    id: 'vision',
    label: 'Vision',
    heading: 'A trusted, confidential partner for strategic growth.',
    points: [
      'To become a trusted business partner to our clients and their customers.',
      'To support clients in achieving their business strategies with confidence and clarity.',
      'To operate with utmost efficiency and strict confidentiality.',
    ],
  },
  {
    id: 'quality',
    label: 'Quality',
    heading: 'Quality is woven into every protocol, report, and submission.',
    points: [
      'Consistently meet customer expectations through continuous improvement and timely delivery.',
      'Maintain accurate, reliable, comprehensive data aligned strictly with ICH-GCP, GLP, and GMP guidelines.',
    ],
  },
  {
    id: 'strategy',
    label: 'Strategy',
    heading: 'Smart work paired with disciplined execution.',
    points: [
      'Deliver quality regulatory and research outputs within realistic, sponsor-aligned timelines.',
      'Raise the benchmark consistently across scientific analysis, compliance, and client communication.',
    ],
  },
];

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  summary: string;
  photoUrl: string;
  photoAlt: string;
  photoClassName: string;
}

export const LEADERSHIP_TEAM: TeamMember[] = [
  {
    id: 'babarao-vikram',
    name: 'Babarao Vikram',
    designation: 'Founder, CEO & Director',
    summary:
      '23 years of experience in the pharmaceutical and healthcare sectors. MS Pharma, with expertise in pharmacy, toxicology and pharmaceutical consulting.',
    photoUrl: '/assets/aistudio/Baburao-vikram_515c0e0f.png',
    photoAlt: 'Portrait of Babarao Vikram, Founder, CEO & Director',
    photoClassName: 'object-cover object-top',
  },
  {
    id: 'rupavati-vikram',
    name: 'Rupavati Vikram',
    designation: 'Director & Co-Founder | Human Resources',
    summary:
      'Experience in hospital management, hospitality, patient relations, human resource management and professional training.',
    photoUrl: '/assets/aistudio/Rupavati-Vikram_4f696d02.png',
    photoAlt: 'Portrait of Rupavati Vikram, Director & Co-Founder | Human Resources',
    photoClassName: 'object-cover object-top',
  },
];

export const ADVISORY_TEAM: TeamMember[] = [
  {
    id: 'navanish-vikram',
    name: 'Navanish Vikram',
    designation: 'Advisory Consultant',
    summary:
      'Focuses on market access, business development and advising clients on business opportunities and market development.',
    photoUrl: '/assets/aistudio/Navanish-Vikram_bd7b27ed.png',
    photoAlt: 'Portrait of Navanish Vikram, Advisory Consultant',
    photoClassName: 'object-cover object-top scale-[1.35] origin-[50%_10%]',
  },
];
