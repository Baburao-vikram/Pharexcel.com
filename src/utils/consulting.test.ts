import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ADVISORY_TEAM,
  INDUSTRIES,
  LEADERSHIP_TEAM,
  NAV_ITEMS,
  REGULATORY_AUTHORITIES,
  RESEARCH_PUBLICATIONS,
  SERVICES,
  type AppRoute,
} from '../data/pharexcelData';
import { LANGUAGE_OPTIONS } from '../i18n/types';
import { TRANSLATIONS } from '../i18n/translations';
import {
  KNOWS_ABOUT_TERMS,
  PAGE_SEO,
  SITE_URL,
  buildStructuredData,
  getCanonicalUrl,
} from '../seo/pageSeo';
import {
  filterAuthoritiesByRegion,
  filterServicesByCategory,
  findServiceById,
  formatTelHref,
  getPageTitle,
  normalizeRoute,
} from './consulting';

test('NAV_ITEMS follows the exact required six-page order', () => {
  assert.deepEqual(
    NAV_ITEMS.map((item) => item.label),
    ['Home', 'About Us', 'Services', 'Industries', 'Market Access', 'Contact Us'],
  );
  assert.deepEqual(
    NAV_ITEMS.map((item) => item.path),
    ['/', '/about', '/services', '/industries', '/market-access', '/contact'],
  );
});

test('normalizeRoute maps valid paths, trailing slashes, and falls back unknown routes to home', () => {
  assert.equal(normalizeRoute('/'), '/');
  assert.equal(normalizeRoute('/about'), '/about');
  assert.equal(normalizeRoute('/about/'), '/about');
  assert.equal(normalizeRoute('/leadership'), '/leadership');
  assert.equal(normalizeRoute('/leadership/'), '/leadership');
  assert.equal(normalizeRoute('/services/'), '/services');
  assert.equal(normalizeRoute('/industries'), '/industries');
  assert.equal(normalizeRoute('/market-access'), '/market-access');
  assert.equal(normalizeRoute('/contact'), '/contact');
  assert.equal(normalizeRoute('/unknown-page'), '/');
});

test('getPageTitle returns descriptive page title for every route', () => {
  assert.match(getPageTitle('/'), /Pharexcel Consulting/);
  assert.equal(getPageTitle('/about'), 'About Us — Pharexcel Consulting');
  assert.equal(getPageTitle('/leadership'), 'Leadership & Advisory — Pharexcel Consulting');
  assert.equal(getPageTitle('/contact'), 'Contact Us — Pharexcel Consulting');
});

test('LEADERSHIP_TEAM and ADVISORY_TEAM reflect exact updated designations and zero HR references', () => {
  assert.deepEqual(
    LEADERSHIP_TEAM.map((m) => ({ name: m.name, designation: m.designation })),
    [
      { name: 'Babarao Vikram', designation: 'Founder, CEO & Director' },
      { name: 'Rupavati Vikram', designation: 'Director' },
    ],
  );
  assert.deepEqual(
    ADVISORY_TEAM.map((m) => ({ name: m.name, designation: m.designation })),
    [{ name: 'Navanish', designation: 'Business Advisor' }],
  );
  for (const member of [...LEADERSHIP_TEAM, ...ADVISORY_TEAM]) {
    assert.ok(member.photoUrl.startsWith('/assets/aistudio/'));
    assert.doesNotMatch(member.designation, /human resources|business development executive|consultant/i);
    assert.doesNotMatch(member.summary, /human resource/i);
    assert.doesNotMatch(member.photoAlt, /human resource/i);
  }
});

test('SERVICES have no numeric prefixes and include all required categories, manuscript writing, and publications', () => {
  const requiredTitles = [
    'Clinical Research Services',
    'Regulatory Affairs',
    'Toxicology Services',
    'Quality Systems and Compliance',
    'Market Access',
    'Marketing and Post-Market Support',
    'Training',
    'Other Services',
  ];
  for (const title of requiredTitles) {
    assert.ok(SERVICES.some((s) => s.title === title), `Missing service: ${title}`);
  }
  for (const service of SERVICES) {
    assert.doesNotMatch(service.title, /^\d+[.)\s]/);
  }

  const otherServices = findServiceById(SERVICES, 'other-services');
  assert.ok(otherServices);
  assert.ok(otherServices.deliverables.includes('Scientific Manuscript Writing'));
  assert.ok(otherServices.deliverables.includes('Research Publications Support'));
  assert.equal(RESEARCH_PUBLICATIONS.length, 9);
});

test('filterServicesByCategory returns full list for all and narrows accurately', () => {
  const all = filterServicesByCategory(SERVICES, 'all');
  assert.equal(all.length, SERVICES.length);

  const clinical = filterServicesByCategory(SERVICES, 'clinical');
  assert.ok(clinical.length >= 2);
  assert.ok(clinical.every((s) => s.category === 'clinical'));

  const toxicology = filterServicesByCategory(SERVICES, 'toxicology');
  assert.equal(toxicology.length, 1);
  assert.equal(toxicology[0].id, 'toxicology-pde');

  const other = filterServicesByCategory(SERVICES, 'other-services');
  assert.equal(other.length, 1);
  assert.equal(other[0].id, 'other-services');
});

test('filterAuthoritiesByRegion returns regional regulatory authorities', () => {
  const all = filterAuthoritiesByRegion(REGULATORY_AUTHORITIES, 'all');
  assert.equal(all.length, REGULATORY_AUTHORITIES.length);

  const india = filterAuthoritiesByRegion(REGULATORY_AUTHORITIES, 'india');
  assert.deepEqual(
    india.map((a) => a.acronym),
    ['CDSCO', 'FSSAI', 'CIB', 'AYUSH'],
  );

  const europe = filterAuthoritiesByRegion(REGULATORY_AUTHORITIES, 'europe');
  assert.ok(europe.some((a) => a.acronym === 'CE Mark'));
  assert.ok(europe.some((a) => a.acronym === 'EMA'));
  assert.ok(europe.some((a) => a.acronym === 'EFSA'));
});

test('findServiceById and formatTelHref work accurately', () => {
  const found = findServiceById(SERVICES, 'quality-systems');
  assert.ok(found);
  assert.equal(found.title, 'Quality Systems and Compliance');
  assert.equal(findServiceById(SERVICES, 'nonexistent'), undefined);
  assert.equal(formatTelHref('+91-9878551428'), 'tel:+919878551428');
});

test('LANGUAGE_OPTIONS lists all ten required languages with exact abbreviations and directions', () => {
  assert.deepEqual(
    LANGUAGE_OPTIONS.map((opt) => ({
      code: opt.code,
      abbr: opt.abbr,
      nativeName: opt.nativeName,
      dir: opt.dir,
    })),
    [
      { code: 'en', abbr: 'ENG', nativeName: 'English', dir: 'ltr' },
      { code: 'es', abbr: 'SPN', nativeName: 'Español', dir: 'ltr' },
      { code: 'fr', abbr: 'FRN', nativeName: 'Français', dir: 'ltr' },
      { code: 'de', abbr: 'GER', nativeName: 'Deutsch', dir: 'ltr' },
      { code: 'ko', abbr: 'KOR', nativeName: '한국어', dir: 'ltr' },
      { code: 'ja', abbr: 'JPN', nativeName: '日本語', dir: 'ltr' },
      { code: 'ru', abbr: 'RUS', nativeName: 'Русский', dir: 'ltr' },
      { code: 'zh', abbr: 'CHN', nativeName: '中文', dir: 'ltr' },
      { code: 'ar', abbr: 'ARB', nativeName: 'العربية', dir: 'rtl' },
      { code: 'hi', abbr: 'HIN', nativeName: 'हिन्दी', dir: 'ltr' },
    ],
  );
});

function assertNoEmptyStrings(value: unknown, path: string): void {
  if (path.endsWith('.about.pillarPrefix')) {
    return;
  }
  if (typeof value === 'string') {
    assert.ok(value.trim().length > 0, `Empty translation string at ${path}`);
    return;
  }
  if (Array.isArray(value)) {
    assert.ok(value.length > 0, `Empty translation array at ${path}`);
    value.forEach((item, index) => assertNoEmptyStrings(item, `${path}[${index}]`));
    return;
  }
  if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      assertNoEmptyStrings(v, `${path}.${k}`);
    }
  }
}

test('TRANSLATIONS cover every route, service, industry, authority, and team member with zero empty strings', () => {
  const routes: AppRoute[] = [
    '/',
    '/about',
    '/leadership',
    '/services',
    '/industries',
    '/market-access',
    '/contact',
  ];

  for (const option of LANGUAGE_OPTIONS) {
    const bundle = TRANSLATIONS[option.code];
    assert.ok(bundle, `Missing translation bundle for ${option.code}`);
    assertNoEmptyStrings(bundle, option.code);

    for (const route of routes) {
      assert.ok(bundle.pageTitles[route], `${option.code} missing pageTitle for ${route}`);
      assert.ok(bundle.nav[route], `${option.code} missing nav label for ${route}`);
    }

    for (const service of SERVICES) {
      const tr = bundle.services.items[service.id];
      assert.ok(tr, `${option.code} missing service translation for ${service.id}`);
      assert.equal(
        tr.deliverables.length,
        service.deliverables.length,
        `${option.code} deliverables mismatch for ${service.id}`,
      );
      assert.equal(
        tr.sectors.length,
        service.sectors.length,
        `${option.code} sectors mismatch for ${service.id}`,
      );
      assert.doesNotMatch(tr.title, /^\d+[.)\s]/, `${option.code} service title has numeric prefix: ${tr.title}`);
    }

    for (const industry of INDUSTRIES) {
      const tr = bundle.industries.items[industry.id];
      assert.ok(tr, `${option.code} missing industry translation for ${industry.id}`);
      assert.equal(
        tr.scope.length,
        industry.scope.length,
        `${option.code} industry scope mismatch for ${industry.id}`,
      );
    }

    for (const auth of REGULATORY_AUTHORITIES) {
      const tr = bundle.marketAccess.authorities[auth.id];
      assert.ok(tr, `${option.code} missing authority translation for ${auth.id}`);
      assert.equal(
        tr.pathways.length,
        auth.pathways.length,
        `${option.code} authority pathways mismatch for ${auth.id}`,
      );
    }

    assert.ok(bundle.leadership.members['babarao-vikram']);
    assert.ok(bundle.leadership.members['rupavati-vikram']);
    assert.ok(bundle.leadership.members['navanish-vikram']);
  }

  // English leadership designations remain strictly exact
  assert.equal(
    TRANSLATIONS.en.leadership.members['babarao-vikram'].designation,
    'Founder, CEO & Director',
  );
  assert.equal(TRANSLATIONS.en.leadership.members['rupavati-vikram'].designation, 'Director');
  assert.equal(TRANSLATIONS.en.leadership.members['navanish-vikram'].designation, 'Business Advisor');
});

test('PAGE_SEO has unique titles/descriptions, canonical URLs, valid lengths, and JSON-LD', () => {
  const routes: AppRoute[] = [
    '/',
    '/about',
    '/leadership',
    '/services',
    '/industries',
    '/market-access',
    '/contact',
  ];

  const titles = new Set<string>();
  const descriptions = new Set<string>();

  for (const route of routes) {
    const seo = PAGE_SEO[route];
    assert.ok(seo, `Missing SEO entry for ${route}`);
    assert.ok(!titles.has(seo.title), `Duplicate title: ${seo.title}`);
    assert.ok(!descriptions.has(seo.description), `Duplicate description on ${route}`);
    titles.add(seo.title);
    descriptions.add(seo.description);

    assert.ok(
      seo.title.length >= 30 && seo.title.length <= 60,
      `Title length out of 30-60 range on ${route} (${seo.title.length}): ${seo.title}`,
    );
    assert.ok(
      seo.description.length >= 120 && seo.description.length <= 160,
      `Description length out of 120-160 range on ${route} (${seo.description.length}): ${seo.description}`,
    );

    const canonical = getCanonicalUrl(route);
    assert.ok(canonical.startsWith(SITE_URL));

    const sd = buildStructuredData(route) as { '@graph': Array<{ '@type': string }> };
    const types = sd['@graph'].map((n) => n['@type']);
    assert.ok(types.includes('ProfessionalService'));
    assert.ok(types.includes('WebSite'));
    assert.ok(types.includes('BreadcrumbList'));
    if (route === '/services') {
      assert.ok(types.includes('OfferCatalog'));
    }
    if (route === '/leadership') {
      assert.equal(types.filter((t) => t === 'Person').length, 3);
    }
  }
});

test('Requested SEO keywords are covered across KNOWS_ABOUT_TERMS and English page copy', () => {
  const englishCorpus = JSON.stringify(TRANSLATIONS.en).toLowerCase();
  const requiredTerms = [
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
    'Pharmaceutical Consulting India',
    'Pharmaceutical Development',
    'Pharmaceutical Regulatory Consulting',
    'CDSCO Regulatory Consultancy',
    'AYUSH Licensing',
    'GMP Certification Support',
    'Clinical Research Consulting India',
    'Medical Device Registration',
    'Manuscript Writing Services',
    'Scientific Manuscript Writing',
    'Research Paper Preparation',
    'Research Publications Support',
    'Pharmacovigilance',
    'Post-Marketing Surveillance',
    'Patient Registries',
    'Real-World Evidence Studies',
    'Market Access Consulting India',
  ];

  const knowsLower = new Set(KNOWS_ABOUT_TERMS.map((t) => t.toLowerCase()));
  const seoKwLower = new Set(
    Object.values(PAGE_SEO).flatMap((p) => p.keywords.map((k) => k.toLowerCase())),
  );

  for (const term of requiredTerms) {
    const lower = term.toLowerCase();
    assert.ok(
      knowsLower.has(lower) || seoKwLower.has(lower),
      `Missing keyword from structured data/meta: ${term}`,
    );
    assert.ok(
      englishCorpus.includes(lower) || seoKwLower.has(lower),
      `Missing keyword from English content/SEO: ${term}`,
    );
  }
});

