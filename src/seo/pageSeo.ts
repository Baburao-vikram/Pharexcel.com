import { ADVISORY_TEAM, COMPANY_INFO, LEADERSHIP_TEAM, type AppRoute } from '../data/pharexcelData';

export const SITE_URL = 'https://www.pharexcelconsulting.com';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/og-pharexcel.jpg`;

export interface RouteSeoMeta {
  path: AppRoute;
  breadcrumbName: string;
  title: string;
  description: string;
  keywords: string[];
  schemaType: 'WebPage' | 'AboutPage' | 'CollectionPage' | 'ContactPage';
}

export const PAGE_SEO: Record<AppRoute, RouteSeoMeta> = {
  '/': {
    path: '/',
    breadcrumbName: 'Home',
    title: 'Pharexcel Consulting | Pharmaceutical Consulting India',
    description:
      'Pharmaceutical consulting in India for clinical research, regulatory affairs, toxicology (PDE/OEL/HBEL), medical devices, analytical & market access support.',
    keywords: [
      'Pharmaceutical Consulting India',
      'Clinical Research Consulting India',
      'Regulatory Affairs Consulting',
      'Toxicology Consulting',
      'Pharmaceutical Regulatory Consulting',
      'Market Access Consulting India',
      'Clinical Trials',
      'CTD Dossier Preparation',
    ],
    schemaType: 'WebPage',
  },
  '/about': {
    path: '/about',
    breadcrumbName: 'About Us',
    title: 'About Pharexcel Consulting | Pharma & CRO Experts',
    description:
      'Founded in 2017 in Bengaluru, Pharexcel Consulting delivers pharmaceutical development, clinical research, regulatory strategy, and GMP quality consulting.',
    keywords: [
      'Pharmaceutical Consulting India',
      'Pharmaceutical Development',
      'Pharmaceutical Regulatory Strategy',
      'Clinical Research Consulting India',
      'Toxicology Consulting',
      'GMP Certification Support',
      'Pharexcel Consulting Private Limited',
    ],
    schemaType: 'AboutPage',
  },
  '/leadership': {
    path: '/leadership',
    breadcrumbName: 'Leadership & Advisory',
    title: 'Leadership & Advisory | Pharexcel Consulting',
    description:
      'Meet the leadership and advisory team guiding Pharexcel Consulting across pharmaceutical consulting, toxicology, clinical research, and market access strategy.',
    keywords: [
      'Pharexcel Consulting Leadership',
      'Babarao Vikram',
      'Rupavati Vikram',
      'Navanish Vikram',
      'Pharmaceutical Consulting India',
      'Toxicology Consulting',
    ],
    schemaType: 'WebPage',
  },
  '/services': {
    path: '/services',
    breadcrumbName: 'Services',
    title: 'Clinical, Regulatory, Toxicology & Analytical Services',
    description:
      'Clinical trials, bioequivalence studies, CTD dossiers, FDA 510(k), CE marking, CER/PMCF, analytical method validation, PDE/OEL/HBEL toxicology, and manuscripts.',
    keywords: [
      'Clinical Research Consulting',
      'Clinical Trials',
      'Bioequivalence Studies',
      'Clinical Evaluation',
      'Clinical Trial Management',
      'Regulatory Affairs Consulting',
      'CTD Dossiers',
      'CTD Dossier Preparation',
      'Regulatory Submissions',
      'Drug Approvals',
      'Pharmaceutical Regulatory Strategy',
      'Medical Device Regulatory Consulting',
      'FDA 510(k) Submission',
      'CE Marking',
      'ISO 13485 Certification Support',
      'Clinical Evaluation Reports (CER)',
      'Post-Market Clinical Follow-up (PMCF)',
      'Analytical Testing',
      'Analytical Services',
      'Analytical Method Validation',
      'Pharmaceutical Method Validation',
      'Toxicology Consulting',
      'PDE Calculations',
      'Permitted Daily Exposure (PDE)',
      'OEL Calculations',
      'Occupational Exposure Limits (OEL)',
      'HBEL Assessments',
      'Health-Based Exposure Limits (HBEL)',
      'Toxicological Risk Assessment',
      'Occupational Exposure Banding',
      'Pharmaceutical Safety Assessment',
      'GMP Certification Support',
      'Pharmacovigilance',
      'Post-Marketing Surveillance',
      'Patient Registries',
      'Real-World Evidence Studies',
      'Manuscript Writing Services',
      'Scientific Manuscript Writing',
      'Research Paper Preparation',
      'Research Publications Support',
    ],
    schemaType: 'CollectionPage',
  },
  '/industries': {
    path: '/industries',
    breadcrumbName: 'Industries',
    title: 'Industries Served | Pharma, Biotech & Medical Devices',
    description:
      'Tailored regulatory, clinical research, toxicology, and quality consulting for pharmaceuticals, biotechnology, medical devices, nutraceuticals, and cosmetics.',
    keywords: [
      'Pharmaceutical Consulting India',
      'Biotechnology Regulatory Consulting',
      'Medical Device Registration',
      'Medical Device Regulatory Consulting',
      'Nutraceuticals Regulatory Consulting',
      'AYUSH Licensing',
      'Cosmetics Regulatory Consulting',
      'Agrochemicals CIB Submissions',
      'Food Manufacturing FSSAI ISO 22000',
    ],
    schemaType: 'CollectionPage',
  },
  '/market-access': {
    path: '/market-access',
    breadcrumbName: 'Market Access',
    title: 'Market Access | CDSCO, AYUSH, FDA & CE Marking India',
    description:
      'Market access consulting in India covering CDSCO regulatory consultancy, AYUSH licensing, FDA 510(k) submission, CE marking, EMA, EFSA, and export certificates.',
    keywords: [
      'Market Access Consulting India',
      'CDSCO Regulatory Consultancy',
      'AYUSH Licensing',
      'FDA 510(k) Submission',
      'CE Marking',
      'Medical Device Registration',
      'EMA Regulatory Support',
      'FSSAI Registration',
      'EFSA Compliance',
      'Central Insecticides Board (CIB)',
      'Free Sales Certificates',
    ],
    schemaType: 'WebPage',
  },
  '/contact': {
    path: '/contact',
    breadcrumbName: 'Contact Us',
    title: 'Contact Pharexcel Consulting | Bengaluru, India',
    description:
      'Contact Pharexcel Consulting in Bengaluru, Karnataka for pharmaceutical, clinical research, toxicology, analytical, medical device, and regulatory inquiries.',
    keywords: [
      'Contact Pharexcel Consulting',
      'Pharmaceutical Consulting India',
      'Bengaluru Clinical Research Consulting',
      'Regulatory Affairs Consultancy India',
    ],
    schemaType: 'ContactPage',
  },
};

export const KNOWS_ABOUT_TERMS: string[] = [
  'Clinical Research Consulting',
  'Clinical Trials',
  'Bioequivalence Studies',
  'Clinical Evaluation',
  'Clinical Trial Management',
  'Pharmacovigilance',
  'Post-Marketing Surveillance',
  'Patient Registries',
  'Real-World Evidence Studies',
  'Regulatory Affairs Consulting',
  'CTD Dossiers',
  'CTD Dossier Preparation',
  'Regulatory Submissions',
  'Drug Approvals',
  'Pharmaceutical Regulatory Strategy',
  'Pharmaceutical Regulatory Consulting',
  'Medical Device Regulatory Consulting',
  'Medical Device Registration',
  'FDA 510(k) Submission',
  'CE Marking',
  'ISO 13485 Certification Support',
  'Clinical Evaluation Reports (CER)',
  'Post-Market Clinical Follow-up (PMCF)',
  'Analytical Testing',
  'Analytical Services',
  'Analytical Method Validation',
  'Pharmaceutical Method Validation',
  'Toxicology Consulting',
  'PDE Calculations',
  'Permitted Daily Exposure (PDE)',
  'OEL Calculations',
  'Occupational Exposure Limits (OEL)',
  'HBEL Assessments',
  'Health-Based Exposure Limits (HBEL)',
  'Toxicological Risk Assessment',
  'Occupational Exposure Banding',
  'Pharmaceutical Safety Assessment',
  'Pharmaceutical Consulting India',
  'Pharmaceutical Development',
  'CDSCO Regulatory Consultancy',
  'AYUSH Licensing',
  'GMP Certification Support',
  'Market Access Consulting India',
  'Manuscript Writing Services',
  'Scientific Manuscript Writing',
  'Research Paper Preparation',
  'Research Publications Support',
];

export function getCanonicalUrl(route: AppRoute): string {
  return route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`;
}

export function buildStructuredData(route: AppRoute): Record<string, unknown> {
  const seo = PAGE_SEO[route];
  const canonicalUrl = getCanonicalUrl(route);

  const organizationNode: Record<string, unknown> = {
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#organization`,
    name: COMPANY_INFO.name,
    legalName: COMPANY_INFO.legalName,
    url: `${SITE_URL}/`,
    foundingDate: String(COMPANY_INFO.foundedYear),
    telephone: COMPANY_INFO.phone,
    email: COMPANY_INFO.primaryEmail,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bengaluru',
      addressRegion: 'Karnataka',
      addressCountry: 'IN',
    },
    areaServed: ['India', 'United States', 'Europe', 'Global'],
    sameAs: [COMPANY_INFO.linkedinUrl, COMPANY_INFO.facebookUrl],
    knowsAbout: KNOWS_ABOUT_TERMS,
  };

  const websiteNode: Record<string, unknown> = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: COMPANY_INFO.name,
    publisher: { '@id': `${SITE_URL}/#organization` },
  };

  const breadcrumbItems: Array<Record<string, unknown>> = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${SITE_URL}/`,
    },
  ];
  if (route !== '/') {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: seo.breadcrumbName,
      item: canonicalUrl,
    });
  }

  const webPageNode: Record<string, unknown> = {
    '@type': seo.schemaType,
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: seo.title,
    description: seo.description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
  };

  const graph: Array<Record<string, unknown>> = [
    organizationNode,
    websiteNode,
    webPageNode,
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbItems,
    },
  ];

  if (route === '/services') {
    graph.push({
      '@type': 'OfferCatalog',
      '@id': `${SITE_URL}/services#catalog`,
      name: 'Pharexcel Consulting Service Portfolio',
      provider: { '@id': `${SITE_URL}/#organization` },
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Clinical Research Consulting',
            description:
              'Clinical trials, bioequivalence studies, clinical evaluation, pharmacovigilance, and ICH-GCP clinical trial management.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Regulatory Affairs Consulting',
            description:
              'CTD dossiers, CTD dossier preparation, regulatory submissions, drug approvals coordination, and pharmaceutical regulatory strategy.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Medical Device Regulatory Consulting',
            description:
              'FDA 510(k) submission, CE marking, ISO 13485 certification support, Clinical Evaluation Reports (CER), and Post-Market Clinical Follow-up (PMCF).',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Analytical Services',
            description:
              'Analytical testing coordination, analytical method validation, and pharmaceutical method validation support.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Toxicology Consulting',
            description:
              'PDE calculations, OEL calculations, HBEL assessments, toxicological risk assessment, occupational exposure banding, and pharmaceutical safety assessment.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Pharmaceutical Consulting & Scientific Writing',
            description:
              'Pharmaceutical development, GMP certification support, market access consulting, manuscript writing services, and research publications support.',
          },
        },
      ],
    });
  }

  if (route === '/leadership') {
    for (const member of [...LEADERSHIP_TEAM, ...ADVISORY_TEAM]) {
      graph.push({
        '@type': 'Person',
        name: member.name,
        jobTitle: member.designation,
        description: member.summary,
        worksFor: { '@id': `${SITE_URL}/#organization` },
      });
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
