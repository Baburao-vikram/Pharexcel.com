import { ExternalLink, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/pharexcelData';
import { formatTelHref } from '../utils/consulting';

export function ContactPage() {
  return (
    <>
      <section className="bg-white border-b border-[#DCE4EA] py-14 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <p className="text-[13px] font-medium text-[#0E668A] mb-3">Contact Us</p>
          <div className="max-w-2xl">
            <h1 className="balance-text font-display text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#09354B]">
              Get in touch with {COMPANY_INFO.name}
            </h1>
            <p className="mt-4 text-[15.5px] leading-[1.68] text-[#465866] max-w-[58ch]">
              Reach our advisory team in {COMPANY_INFO.location} directly by telephone or email for
              clinical research, toxicology, regulatory affairs, quality systems, or market access
              discussions.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F8FAFB]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href={formatTelHref(COMPANY_INFO.phone)}
              className="group bg-white border border-[#DCE4EA] hover:border-[#0A4D6E]/60 rounded-lg p-7 sm:p-8 flex items-start gap-4 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E]"
            >
              <div className="w-11 h-11 rounded-md bg-[#F1F6F9] border border-[#DCE4EA] flex items-center justify-center text-[#0A4D6E] shrink-0">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[12.5px] font-medium text-[#647685]">Telephone</p>
                <p className="mt-1.5 font-display text-[22px] font-semibold text-[#09354B] group-hover:underline tab-nums">
                  {COMPANY_INFO.phone}
                </p>
                <p className="mt-2 text-[13.5px] text-[#465866]">
                  Tap or click to place a direct call.
                </p>
              </div>
            </a>

            <a
              href={`mailto:${COMPANY_INFO.primaryEmail}`}
              className="group bg-white border border-[#DCE4EA] hover:border-[#0A4D6E]/60 rounded-lg p-7 sm:p-8 flex items-start gap-4 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E]"
            >
              <div className="w-11 h-11 rounded-md bg-[#F1F6F9] border border-[#DCE4EA] flex items-center justify-center text-[#0A4D6E] shrink-0">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-[12.5px] font-medium text-[#647685]">Email</p>
                <p className="mt-1.5 font-display text-[19px] sm:text-[21px] font-semibold text-[#09354B] group-hover:underline break-all">
                  {COMPANY_INFO.primaryEmail}
                </p>
                <p className="mt-2 text-[13.5px] text-[#465866]">
                  Primary email for consulting and project inquiries.
                </p>
              </div>
            </a>

            <a
              href={`mailto:${COMPANY_INFO.secondaryEmail}`}
              className="group bg-white border border-[#DCE4EA] hover:border-[#0A4D6E]/60 rounded-lg p-7 sm:p-8 flex items-start gap-4 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E]"
            >
              <div className="w-11 h-11 rounded-md bg-[#F1F6F9] border border-[#DCE4EA] flex items-center justify-center text-[#0A4D6E] shrink-0">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-[12.5px] font-medium text-[#647685]">Secondary Email</p>
                <p className="mt-1.5 font-display text-[19px] sm:text-[21px] font-semibold text-[#09354B] group-hover:underline break-all">
                  {COMPANY_INFO.secondaryEmail}
                </p>
                <p className="mt-2 text-[13.5px] text-[#465866]">
                  Alternative direct email address for our team.
                </p>
              </div>
            </a>

            <div className="bg-white border border-[#DCE4EA] rounded-lg p-7 sm:p-8 flex items-start gap-4">
              <div className="w-11 h-11 rounded-md bg-[#F1F6F9] border border-[#DCE4EA] flex items-center justify-center text-[#0A4D6E] shrink-0">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[12.5px] font-medium text-[#647685]">Headquarters</p>
                <p className="mt-1.5 font-display text-[20px] font-semibold text-[#09354B]">
                  {COMPANY_INFO.location}
                </p>
                <p className="mt-2 text-[13.5px] text-[#465866]">
                  {COMPANY_INFO.legalName}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-[#DCE4EA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-[14px] text-[#465866]">
              <Globe className="w-4 h-4 text-[#0A4D6E] shrink-0" aria-hidden="true" />
              <span>{COMPANY_INFO.website}</span>
            </div>

            <div className="flex items-center gap-6 text-[14px] font-medium text-[#0A4D6E]">
              <a
                href={COMPANY_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#072230] underline underline-offset-4"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={COMPANY_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#072230] underline underline-offset-4"
              >
                <span>Facebook</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
