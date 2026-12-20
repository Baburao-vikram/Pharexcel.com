import { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, INDUSTRIES, SERVICES } from '../data/pharexcelData';
import {
  buildInquiryReference,
  findServiceById,
  hasValidationErrors,
  validateInquiry,
  type InquiryFormData,
  type InquiryValidationErrors,
} from '../utils/consulting';

interface ContactSectionProps {
  prefilledServiceId: string;
}

interface SubmittedReceipt {
  reference: string;
  fullName: string;
  email: string;
  serviceTitle: string;
  industry: string;
}

const INITIAL_FORM: InquiryFormData = {
  fullName: '',
  organization: '',
  email: '',
  phone: '',
  serviceId: 'clinical-research',
  industry: INDUSTRIES[0].name,
  message: '',
};

export function ContactSection({ prefilledServiceId }: ContactSectionProps) {
  const [form, setForm] = useState<InquiryFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);

  useEffect(() => {
    if (prefilledServiceId) {
      setForm((prev) => ({ ...prev, serviceId: prefilledServiceId }));
      setReceipt(null);
      setErrors((prev) => ({ ...prev, serviceId: undefined }));
    }
  }, [prefilledServiceId]);

  const handleFieldChange = <K extends keyof InquiryFormData>(
    field: K,
    value: InquiryFormData[K],
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof InquiryValidationErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateInquiry(form);
    if (hasValidationErrors(validation)) {
      setErrors(validation);
      return;
    }

    const matchedService = findServiceById(SERVICES, form.serviceId);
    setReceipt({
      reference: buildInquiryReference(Date.now()),
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      serviceTitle: matchedService?.title ?? 'General Consultation',
      industry: form.industry,
    });
    setErrors({});
    setForm(INITIAL_FORM);
  };

  const handleReset = () => {
    setReceipt(null);
    setErrors({});
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <h2 className="balance-text font-display text-[clamp(1.75rem,2.8vw,2.45rem)] font-bold tracking-[-0.02em] text-[#09354B] leading-[1.15]">
              Discuss your regulatory or clinical roadmap
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#465866] max-w-[46ch]">
              Share your product scope, target market, and timeline. Our scientific and regulatory
              team will follow up directly with next steps.
            </p>

            <div className="mt-9 pt-8 border-t border-[#DCE4EA] space-y-5">
              <div className="flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-[#0A4D6E] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-[12.5px] font-medium text-[#647685]">Telephone</p>
                  <a
                    href={`tel:${COMPANY_INFO.phone.replace(/-/g, '')}`}
                    className="mt-0.5 inline-block text-[15px] font-medium text-[#09354B] hover:underline tab-nums"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-[#0A4D6E] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-[12.5px] font-medium text-[#647685]">Email</p>
                  <div className="mt-0.5 flex flex-col gap-0.5">
                    <a
                      href={`mailto:${COMPANY_INFO.primaryEmail}`}
                      className="text-[15px] font-medium text-[#09354B] hover:underline break-all"
                    >
                      {COMPANY_INFO.primaryEmail}
                    </a>
                    <a
                      href={`mailto:${COMPANY_INFO.secondaryEmail}`}
                      className="text-[14px] text-[#465866] hover:text-[#09354B] hover:underline break-all"
                    >
                      {COMPANY_INFO.secondaryEmail}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#0A4D6E] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-[12.5px] font-medium text-[#647685]">Headquarters</p>
                  <p className="mt-0.5 text-[15px] text-[#0F1E29]">{COMPANY_INFO.location}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#F8FAFB] border border-[#DCE4EA] rounded-xl p-6 sm:p-8">
              {receipt ? (
                <div role="status" aria-live="polite" className="py-4">
                  <div className="flex items-center gap-3 text-[#0A4D6E]">
                    <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-[21px] font-bold text-[#09354B]">
                      Inquiry received
                    </h3>
                  </div>

                  <p className="mt-3 text-[15px] leading-[1.6] text-[#2A3B47]">
                    Thank you, <strong className="font-semibold">{receipt.fullName}</strong>. Your
                    consultation brief has been prepared with reference{' '}
                    <span className="font-mono text-[#09354B] font-medium tab-nums">
                      {receipt.reference}
                    </span>
                    .
                  </p>

                  <dl className="mt-6 pt-5 border-t border-[#DCE4EA] grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px]">
                    <div>
                      <dt className="text-[#647685] text-[12.5px]">Service Area</dt>
                      <dd className="mt-0.5 font-medium text-[#09354B]">{receipt.serviceTitle}</dd>
                    </div>
                    <div>
                      <dt className="text-[#647685] text-[12.5px]">Industry Sector</dt>
                      <dd className="mt-0.5 font-medium text-[#09354B]">{receipt.industry}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-[#647685] text-[12.5px]">Reply Email</dt>
                      <dd className="mt-0.5 font-medium text-[#09354B] break-all">{receipt.email}</dd>
                    </div>
                  </dl>

                  <p className="mt-5 text-[13px] leading-[1.55] text-[#465866]">
                    This web preview records your inquiry locally. For immediate submission to our
                    advisory desk, you may also email{' '}
                    <a
                      href={`mailto:${COMPANY_INFO.primaryEmail}?subject=${encodeURIComponent(`Consultation Request ${receipt.reference} - ${receipt.serviceTitle}`)}`}
                      className="text-[#0A4D6E] font-medium underline"
                    >
                      {COMPANY_INFO.primaryEmail}
                    </a>{' '}
                    directly.
                  </p>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 px-5 py-2.5 text-[13px] font-medium text-white bg-[#0A4D6E] hover:bg-[#09354B] rounded-md transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] focus-visible:ring-offset-2"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="inquiry-full-name"
                        className="block text-[13px] font-medium text-[#09354B] mb-1.5"
                      >
                        Full Name <span className="text-[#9E2A2B]" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="inquiry-full-name"
                        type="text"
                        autoComplete="name"
                        required
                        value={form.fullName}
                        onChange={(e) => handleFieldChange('fullName', e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                        placeholder="Dr. Priya Nair"
                        className="w-full px-3.5 py-2.5 text-[14.5px] bg-white border border-[#C6D2DB] rounded-md text-[#0F1E29] placeholder:text-[#8A9BA8] focus:outline-none focus:border-[#0A4D6E] focus:ring-2 focus:ring-[#0A4D6E]/20"
                      />
                      {errors.fullName && (
                        <p id="error-full-name" className="mt-1.5 text-[12.5px] font-medium text-[#9E2A2B]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-org"
                        className="block text-[13px] font-medium text-[#09354B] mb-1.5"
                      >
                        Organization
                      </label>
                      <input
                        id="inquiry-org"
                        type="text"
                        autoComplete="organization"
                        value={form.organization}
                        onChange={(e) => handleFieldChange('organization', e.target.value)}
                        placeholder="Company or Research Institute"
                        className="w-full px-3.5 py-2.5 text-[14.5px] bg-white border border-[#C6D2DB] rounded-md text-[#0F1E29] placeholder:text-[#8A9BA8] focus:outline-none focus:border-[#0A4D6E] focus:ring-2 focus:ring-[#0A4D6E]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-[13px] font-medium text-[#09354B] mb-1.5"
                      >
                        Work Email <span className="text-[#9E2A2B]" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        autoComplete="email"
                        required
                        value={form.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                        placeholder="name@company.com"
                        className="w-full px-3.5 py-2.5 text-[14.5px] bg-white border border-[#C6D2DB] rounded-md text-[#0F1E29] placeholder:text-[#8A9BA8] focus:outline-none focus:border-[#0A4D6E] focus:ring-2 focus:ring-[#0A4D6E]/20"
                      />
                      {errors.email && (
                        <p id="error-email" className="mt-1.5 text-[12.5px] font-medium text-[#9E2A2B]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-[13px] font-medium text-[#09354B] mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'error-phone' : undefined}
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2.5 text-[14.5px] bg-white border border-[#C6D2DB] rounded-md text-[#0F1E29] placeholder:text-[#8A9BA8] focus:outline-none focus:border-[#0A4D6E] focus:ring-2 focus:ring-[#0A4D6E]/20"
                      />
                      {errors.phone && (
                        <p id="error-phone" className="mt-1.5 text-[12.5px] font-medium text-[#9E2A2B]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="inquiry-service"
                        className="block text-[13px] font-medium text-[#09354B] mb-1.5"
                      >
                        Primary Service <span className="text-[#9E2A2B]" aria-hidden="true">*</span>
                      </label>
                      <select
                        id="inquiry-service"
                        value={form.serviceId}
                        onChange={(e) => handleFieldChange('serviceId', e.target.value)}
                        aria-invalid={Boolean(errors.serviceId)}
                        aria-describedby={errors.serviceId ? 'error-service' : undefined}
                        className="w-full px-3.5 py-2.5 text-[14.5px] bg-white border border-[#C6D2DB] rounded-md text-[#0F1E29] focus:outline-none focus:border-[#0A4D6E] focus:ring-2 focus:ring-[#0A4D6E]/20"
                      >
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.index}. {service.title}
                          </option>
                        ))}
                      </select>
                      {errors.serviceId && (
                        <p id="error-service" className="mt-1.5 text-[12.5px] font-medium text-[#9E2A2B]">
                          {errors.serviceId}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-industry"
                        className="block text-[13px] font-medium text-[#09354B] mb-1.5"
                      >
                        Industry Sector
                      </label>
                      <select
                        id="inquiry-industry"
                        value={form.industry}
                        onChange={(e) => handleFieldChange('industry', e.target.value)}
                        className="w-full px-3.5 py-2.5 text-[14.5px] bg-white border border-[#C6D2DB] rounded-md text-[#0F1E29] focus:outline-none focus:border-[#0A4D6E] focus:ring-2 focus:ring-[#0A4D6E]/20"
                      >
                        {INDUSTRIES.map((sector) => (
                          <option key={sector.id} value={sector.name}>
                            {sector.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-[13px] font-medium text-[#09354B] mb-1.5"
                    >
                      Project Summary <span className="text-[#9E2A2B]" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'error-message' : undefined}
                      placeholder="Briefly describe your product category, target regulatory authority, and desired timeline."
                      className="w-full px-3.5 py-2.5 text-[14.5px] bg-white border border-[#C6D2DB] rounded-md text-[#0F1E29] placeholder:text-[#8A9BA8] focus:outline-none focus:border-[#0A4D6E] focus:ring-2 focus:ring-[#0A4D6E]/20 resize-y"
                    />
                    {errors.message && (
                      <p id="error-message" className="mt-1.5 text-[12.5px] font-medium text-[#9E2A2B]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-[12.5px] text-[#647685]">
                      All project disclosures are treated with strict confidentiality.
                    </p>
                    <button
                      type="submit"
                      className="px-6 py-3 text-[14px] font-medium text-white bg-[#0A4D6E] hover:bg-[#09354B] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] focus-visible:ring-offset-2"
                    >
                      Request Consultation
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
