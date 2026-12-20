import type {
  RegulatoryAuthority,
  RegulatoryRegion,
  ServiceCategory,
  ServiceOffering,
} from '../data/pharexcelData';

export interface InquiryFormData {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  serviceId: string;
  industry: string;
  message: string;
}

export interface InquiryValidationErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  serviceId?: string;
  message?: string;
}

export function filterServicesByCategory(
  services: ServiceOffering[],
  category: ServiceCategory,
): ServiceOffering[] {
  if (category === 'all') {
    return services;
  }
  return services.filter((item) => item.category === category);
}

export function filterAuthoritiesByRegion(
  authorities: RegulatoryAuthority[],
  region: RegulatoryRegion,
): RegulatoryAuthority[] {
  if (region === 'all') {
    return authorities;
  }
  return authorities.filter((authority) => authority.region === region);
}

export function findServiceById(
  services: ServiceOffering[],
  id: string,
): ServiceOffering | undefined {
  return services.find((item) => item.id === id);
}

export function validateInquiry(data: InquiryFormData): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!data.email.trim()) {
    errors.email = 'Please enter your work email address.';
  } else if (!emailPattern.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (data.phone.trim()) {
    const digitsOnly = data.phone.replace(/\D/g, '');
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      errors.phone = 'Please enter a valid contact number (7–15 digits).';
    }
  }

  if (!data.serviceId.trim()) {
    errors.serviceId = 'Please select a primary area of inquiry.';
  }

  if (!data.message.trim() || data.message.trim().length < 15) {
    errors.message = 'Please share a brief project summary (at least 15 characters).';
  }

  return errors;
}

export function hasValidationErrors(errors: InquiryValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function buildInquiryReference(timestampMs: number): string {
  const shortCode = String(Math.abs(Math.floor(timestampMs))).slice(-6);
  return `PX-${shortCode}`;
}
