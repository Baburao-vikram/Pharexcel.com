import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SERVICES,
  REGULATORY_AUTHORITIES,
} from '../data/pharexcelData';
import {
  buildInquiryReference,
  filterAuthoritiesByRegion,
  filterServicesByCategory,
  findServiceById,
  hasValidationErrors,
  validateInquiry,
} from './consulting';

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
  const indiaAcronyms = india.map((a) => a.acronym);
  assert.deepEqual(indiaAcronyms, ['CDSCO', 'FSSAI', 'CIB', 'AYUSH']);

  const europe = filterAuthoritiesByRegion(REGULATORY_AUTHORITIES, 'europe');
  assert.ok(europe.some((a) => a.acronym === 'CE Mark'));
  assert.ok(europe.some((a) => a.acronym === 'EMA'));
  assert.ok(europe.some((a) => a.acronym === 'EFSA'));
});

test('findServiceById locates existing service or returns undefined', () => {
  const found = findServiceById(SERVICES, 'quality-systems');
  assert.ok(found);
  assert.equal(found.index, '04');
  assert.equal(findServiceById(SERVICES, 'does-not-exist'), undefined);
});

test('validateInquiry flags empty or invalid fields and accepts valid submission', () => {
  const invalid = validateInquiry({
    fullName: '',
    organization: 'BioCorp',
    email: 'invalid-email',
    phone: '123',
    serviceId: '',
    industry: 'Pharmaceuticals',
    message: 'Too short',
  });
  assert.equal(hasValidationErrors(invalid), true);
  assert.ok(invalid.fullName);
  assert.ok(invalid.email);
  assert.ok(invalid.phone);
  assert.ok(invalid.serviceId);
  assert.ok(invalid.message);

  const valid = validateInquiry({
    fullName: 'Dr. Anita Rao',
    organization: 'Apex Lifesciences',
    email: 'anita.rao@apexlifesciences.com',
    phone: '+91-9845012345',
    serviceId: 'toxicology-pde',
    industry: 'Pharmaceuticals & Biologics',
    message: 'Requesting PDE monograph preparation for four active pharmaceutical ingredients.',
  });
  assert.equal(hasValidationErrors(valid), false);
});

test('validateInquiry allows empty optional phone number', () => {
  const valid = validateInquiry({
    fullName: 'Suresh Menon',
    organization: 'MedTech Labs',
    email: 'suresh@medtechlabs.in',
    phone: '',
    serviceId: 'regulatory-affairs',
    industry: 'Medical Devices',
    message: 'Looking for support with CDSCO import licensing and technical file review.',
  });
  assert.equal(hasValidationErrors(valid), false);
});

test('buildInquiryReference produces deterministic PX reference format', () => {
  assert.equal(buildInquiryReference(1797754486791), 'PX-486791');
});
