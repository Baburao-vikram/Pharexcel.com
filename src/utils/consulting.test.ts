import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ADVISORY_TEAM,
  LEADERSHIP_TEAM,
  NAV_ITEMS,
  REGULATORY_AUTHORITIES,
  SERVICES,
} from '../data/pharexcelData';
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

test('LEADERSHIP_TEAM and ADVISORY_TEAM contain exact profiles and uploaded assets', () => {
  assert.deepEqual(
    LEADERSHIP_TEAM.map((m) => m.name),
    ['Babarao Vikram', 'Rupavati Vikram'],
  );
  assert.deepEqual(
    ADVISORY_TEAM.map((m) => m.name),
    ['Navanish Vikram'],
  );
  assert.ok(
    [...LEADERSHIP_TEAM, ...ADVISORY_TEAM].every((m) =>
      m.photoUrl.startsWith('/assets/aistudio/'),
    ),
  );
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
  assert.equal(found.index, '04');
  assert.equal(findServiceById(SERVICES, 'nonexistent'), undefined);
  assert.equal(formatTelHref('+91-9878551428'), 'tel:+919878551428');
});
