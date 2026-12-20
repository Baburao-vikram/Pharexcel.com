export type ServiceCategory =
  | 'all'
  | 'clinical'
  | 'regulatory'
  | 'toxicology'
  | 'quality'
  | 'market-access'
  | 'post-market'
  | 'training'
  | 'other-services';

export type RegulatoryRegion =
  | 'all'
  | 'india'
  | 'north-america'
  | 'europe'
  | 'global-export';

export interface ServiceOffering {
  id: string;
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

export interface ResearchPublication {
  id: string;
  title: string;
  authors: string;
  citation: string;
  url?: string;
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
  heroLabVideo: '/assets/aistudio/Untitled_video_4a3140d3.mp4',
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
  { id: 'clinical', label: 'Clinical Research' },
  { id: 'regulatory', label: 'Regulatory Affairs' },
  { id: 'toxicology', label: 'Toxicology' },
  { id: 'quality', label: 'Quality Systems' },
  { id: 'market-access', label: 'Market Access' },
  { id: 'post-market', label: 'Post-Market Support' },
  { id: 'training', label: 'Training' },
  { id: 'other-services', label: 'Other Services' },
];

export const SERVICES: ServiceOffering[] = [
  {
    id: 'clinical-research',
    category: 'clinical',
    categoryLabel: 'Clinical Research',
    title: 'Clinical Research Services',
    summary:
      'End-to-end trial design, pharmacology, pharmacovigilance, medical device clinical research, and clinical trial management.',
    description:
      'We manage complex clinical development programs across biologics, small molecules, medical devices, and nutraceuticals—executed strictly in accordance with ICH-GCP guidelines within agreed timelines and budgets.',
    deliverables: [
      'Clinical Research',
      'Pharmacology',
      'Pharmacovigilance',
      'Medical Device Clinical Research',
      'Clinical Trial Management',
    ],
    standards: ['ICH-GCP', 'Schedule Y / NDCT', 'ISO 14155'],
    sectors: ['Pharmaceuticals', 'Medical Devices', 'Nutraceuticals'],
    featured: true,
  },
  {
    id: 'regulatory-affairs',
    category: 'regulatory',
    categoryLabel: 'Regulatory Affairs',
    title: 'Regulatory Affairs',
    summary:
      'Regulatory strategy, dossier preparation and submission, licensing, approvals, and product registration support.',
    description:
      'Our regulatory scientists translate complex product data into compliant submissions for pharmaceuticals, food products, cosmetics, and herbal substances—including pharma export documentation and FSSAI pathways to reduce review friction.',
    deliverables: [
      'Regulatory Strategy',
      'Dossier Preparation',
      'Dossier Submission',
      'Licensing and Regulatory Approvals',
      'Product Registration Support',
    ],
    standards: ['CDSCO', 'USFDA', 'EMA', 'FSSAI'],
    sectors: ['Pharmaceuticals', 'Food & Nutraceuticals', 'Cosmetics', 'Herbal & AYUSH'],
  },
  {
    id: 'toxicology-pde',
    category: 'toxicology',
    categoryLabel: 'Toxicology',
    title: 'Toxicology Services',
    summary:
      'Permitted Daily Exposure (PDE) reports, toxicity study conduct, Biological Evaluation Reports (BER), and ISO 10993 assessments.',
    description:
      'Authored since our founding in 2017, our Permitted Daily Exposure (PDE) and Occupational Exposure Limit (OEL) monographs support shared-facility risk assessments and biological safety evaluations for global manufacturers.',
    deliverables: [
      'Permitted Daily Exposure (PDE) Reports',
      'Acute, Sub-acute and Chronic Toxicity Studies',
      'Biological Evaluation Reports (BER)',
      'Biocompatibility Assessment as per ISO 10993',
    ],
    standards: ['ISO 10993-2018', 'EMA HBEL', 'ICH Q3'],
    sectors: ['Pharmaceuticals', 'Medical Devices', 'Agrochemicals'],
  },
  {
    id: 'quality-systems',
    category: 'quality',
    categoryLabel: 'Quality Systems',
    title: 'Quality Systems and Compliance',
    summary:
      'GMP certification support, GCP and GLP compliance, audit support, and ISO 13485:2016, ISO 9001:2015, and ISO 22000 consulting.',
    description:
      'We embed resilient quality systems directly into manufacturing, packaging, and research workflows so your organization passes domestic and international regulatory inspections with confidence.',
    deliverables: [
      'GMP Certification Support',
      'GCP and GLP Compliance',
      'Audit Support',
      'ISO 13485:2016 Certification Support',
      'ISO 9001:2015 Certification Support',
      'ISO 22000 Food Safety Certification Support',
    ],
    standards: ['ISO 13485:2016', 'ISO 9001:2015', 'ISO 22000', 'GMP / GCP / GLP'],
    sectors: ['Pharmaceuticals', 'Medical Devices', 'Food & Packaging'],
  },
  {
    id: 'market-access',
    category: 'market-access',
    categoryLabel: 'Market Access',
    title: 'Market Access',
    summary:
      'Global regulatory pathways covering CE Marking, US FDA, EMA, CDSCO, FSSAI, EFSA, CIB, AYUSH, and Free Sale Certificates.',
    description:
      'From initial product classification to commercial entry, we coordinate multi-country registrations and Free Sale Certificates so compliant products reach domestic and export markets without unnecessary delays.',
    deliverables: [
      'CE Marking',
      'US FDA Regulatory Support',
      'EMA Regulatory Support',
      'CDSCO',
      'FSSAI',
      'EFSA',
      'Central Insecticides Board (CIB)',
      'AYUSH',
      'Free Sale Certificates',
    ],
    standards: ['CE Marking', 'USFDA 510(k)', 'EMA', 'CDSCO', 'CIB', 'AYUSH'],
    sectors: ['Pharmaceuticals', 'Medical Devices', 'Agrochemicals', 'Herbal & AYUSH'],
  },
  {
    id: 'marketing-evidence',
    category: 'post-market',
    categoryLabel: 'Post-Market Support',
    title: 'Marketing and Post-Market Support',
    summary:
      'Post-Marketing Surveillance (PMS) studies, patient registries, and Real-World Evidence (RWE) studies.',
    description:
      'Sustaining market leadership requires credible clinical evidence after launch. Our teams design observational studies, registries, and real-world evidence programs that strengthen product safety and clinical positioning.',
    deliverables: [
      'Post-Marketing Surveillance (PMS) Studies',
      'Patient Registries',
      'Real-World Evidence (RWE) Studies',
    ],
    standards: ['ICH E2E', 'STROBE', 'ICMJE'],
    sectors: ['Pharmaceuticals', 'Medical Devices', 'Nutraceuticals'],
  },
  {
    id: 'capability-training',
    category: 'training',
    categoryLabel: 'Training',
    title: 'Training',
    summary:
      'Professional and technical training delivered through direct knowledge-based workshops and virtual training.',
    description:
      'Equip internal regulatory, QA, and clinical operations staff with practical, up-to-date proficiency in ICH-GCP execution, dossier compilation, ISO systems, and toxicology risk fundamentals.',
    deliverables: [
      'Professional and Technical Training',
      'Direct Knowledge-Based Training',
      'Virtual Training',
    ],
    standards: ['ICH-GCP', 'ISO 13485', 'GMP'],
    sectors: ['Pharmaceuticals', 'Medical Devices', 'Food & Nutraceuticals'],
  },
  {
    id: 'other-services',
    category: 'other-services',
    categoryLabel: 'Other Services',
    title: 'Other Services',
    summary:
      'Scientific manuscript writing, medical and scientific writing, research paper preparation, and research publications support.',
    description:
      'We support sponsors, researchers, and clinical teams in translating study findings into structured scientific documentation, manuscripts, and peer-reviewed research publications.',
    deliverables: [
      'Scientific Manuscript Writing',
      'Medical and Scientific Writing',
      'Research Paper Preparation',
      'Research Publications Support',
    ],
    standards: ['ICMJE', 'STROBE', 'CONSORT'],
    sectors: ['Pharmaceuticals', 'Medical Devices', 'Nutraceuticals', 'Herbal & AYUSH'],
  },
  {
    id: 'preclinical-plant',
    category: 'clinical',
    categoryLabel: 'Clinical Research',
    title: 'Pre-Clinical, Plant & Nutraceutical Research',
    summary:
      'Specialized research consulting for pre-clinical studies, botanical extracts, herbal substances, nutraceuticals, and agriculture.',
    description:
      'Bridging traditional botanical knowledge with contemporary scientific rigor, we support safety profiling, efficacy validation, and regulatory positioning for pre-clinical, plant-derived, food, and functional nutrition lines.',
    deliverables: [
      'Pre-clinical screening and study coordination',
      'Plant research and herbal formulation evaluation',
      'Nutraceutical safety, claim substantiation, and research',
      'Agriculture and food science testing coordination',
    ],
    standards: ['GLP', 'FSSAI Nutraceuticals', 'AYUSH'],
    sectors: ['Nutraceuticals', 'Herbal & AYUSH', 'Agrochemicals'],
  },
];

export const RESEARCH_PUBLICATIONS: ResearchPublication[] = [
  {
    id: 'pub-welme',
    title:
      'Study to assess the performance and safety of Welme Menstrual Pain relief device in women suffering from primary dysmenorrhoea',
    authors: 'Baburao Vikram, Anusuya Davi, Rahul Chopra',
    citation: 'International Journal of Pharmaceutical and Clinical Research, 15(1), 77–84',
    url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=Hc2mDXUAAAAJ&citation_for_view=Hc2mDXUAAAAJ:d1gkVwhDpl0C',
  },
  {
    id: 'pub-grace-hing-dyspepsia',
    title:
      'An open labeled, single arm, clinical study to evaluate efficacy and safety of Grace Hing (Hing Oil 15 mg) HPMC capsules in the treatment of abdominal pain and functional dyspepsia',
    authors: 'Baburao Vikram, Blen Amare, Sunil Gupta',
    citation: 'Volume 12, Issue 3, 775–784',
  },
  {
    id: 'pub-bc-caps',
    title:
      'An open label pilot study to evaluate the efficacy and safety of BC caps for women with abnormal vaginal discharge due to microbial infections: case series',
    authors: 'Baburao Vikram, Neetu Rawal, Sunil Gupta',
    citation:
      'International Journal of Reproduction, Contraception, Obstetrics and Gynaecology, 2022 Apr; 11(4): 1276–1282',
    url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=Hc2mDXUAAAAJ&citation_for_view=Hc2mDXUAAAAJ:qjMakFHDy7sC',
  },
  {
    id: 'pub-neemint',
    title:
      'Efficacy and safety of Neemint capsules in an open label single arm trial of patients with gastrointestinal disorders',
    authors: 'Baburao Vikram, Neetu Rawal, Sunil Gupta',
    citation: 'International Journal of Research in Medical Sciences, 10(5), 1176–1182',
    url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=Hc2mDXUAAAAJ&citation_for_view=Hc2mDXUAAAAJ:2osOgNQ5qMEC',
  },
  {
    id: 'pub-grace-hing-dysmenorrhea',
    title:
      'An open labelled single arm clinical study to evaluate the efficacy and safety of Grace Hing (Hing Oil 15 mg) HPMC capsules in primary dysmenorrhea',
    authors: 'Baburao Vikram, Harsha AM, Sunil Gupta',
    citation: 'International Journal of Recent Scientific Research, 13(12(A)), 2730–2734',
    url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=Hc2mDXUAAAAJ&citation_for_view=Hc2mDXUAAAAJ:9yKSN-GCB0IC',
  },
  {
    id: 'pub-exocool',
    title:
      'Study to assess the performance and safety of Exocool pain numbing device pain due to vaccination and intravenous cannulation in children',
    authors: 'Baburao Vikram, Chaithanya KJ, Rahul Chopra',
    citation: 'International Journal of Pharmaceutical and Clinical Research, 14(11), 259–264',
    url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=Hc2mDXUAAAAJ&citation_for_view=Hc2mDXUAAAAJ:u-x6o8ySG0sC',
  },
  {
    id: 'pub-seraseal',
    title:
      'Efficacy and Safety of Seraseal as a Hemostatic and Dural Sealing Agent in Trauma & Emergency Surgery: A Prospective Post-Marketing Observational Study',
    authors: 'Avinash Melkote, Priyanka D S, Saveen Kumar S, Baburao Vikram, Ajaypal Randhawa',
    citation: 'International Journal of Neurology and Neurosurgery, Volume 17, Number 2, May–August 2025',
  },
  {
    id: 'pub-ivo',
    title:
      'An Open-Labeled, Randomized Clinical Trial to Study the Performance and Safety of an Intravenous Line Organizer (IVO) in a Tertiary Care Hospital',
    authors: 'Baburao Vikram, Renuka Venkatesh, Shruthi Shetty, Priyanka DS, Saveen Kumar S, Derryl Burke',
    citation: 'International Journal of Medical Sciences and Nursing Research, 2024; 4(4): 3–15',
  },
  {
    id: 'pub-virulina',
    title:
      'A double-blind, placebo-controlled, randomized clinical trial to evaluate the efficacy and safety of Virulina® along with standard treatment as per hospital protocol for the treatment of novel coronavirus (COVID-19)',
    authors: 'Dishya Sewda, Manick Totade, Baburao Vikram, Anil Kumar Sharma',
    citation: 'Journal of Drug Delivery & Therapeutics, 2023; 13(9): 91–97',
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
    designation: 'Director',
    summary:
      'Experience in hospital management, hospitality, patient relations and professional training.',
    photoUrl: '/assets/aistudio/Rupavati-Vikram_4f696d02.png',
    photoAlt: 'Portrait of Rupavati Vikram, Director',
    photoClassName: 'object-cover object-top',
  },
];

export const ADVISORY_TEAM: TeamMember[] = [
  {
    id: 'navanish-vikram',
    name: 'Navanish Vikram',
    designation: 'Advisory',
    summary:
      'Focuses on market access, business development and client advisory.',
    photoUrl: '/assets/aistudio/Navanish-Vikram_bd7b27ed.png',
    photoAlt: 'Portrait of Navanish Vikram, Advisory',
    photoClassName: 'object-cover object-top scale-[1.35] origin-[50%_10%]',
  },
];
