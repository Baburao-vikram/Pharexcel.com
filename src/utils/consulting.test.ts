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
    [{ name: 'Navanish Vikram', designation: 'Advisory' }],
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
  assert.equal(TRANSLATIONS.en.leadership.members['navanish-vikram'].designation, 'Advisory');
});

