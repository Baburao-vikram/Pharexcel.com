import { useState } from 'react';
import { ArrowRight, FlaskConical } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import {
  ASSETS,
  COMPANY_INFO,
  INDUSTRIES,
  REGULATORY_AUTHORITIES,
  SERVICES,
  type AppRoute,
} from '../data/pharexcelData';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
}

const CREDENTIALS = [
  {
    value: 'Since 2017',
    label: 'Incorporated under MSME in Bengaluru, India',
  },
  {
    value: 'ICH-GCP / GLP',
    label: 'Compliance across clinical and pre-clinical studies',
  },
  {
    value: 'ISO & PDE',
    label: 'ISO 13485:2016, ISO 10993-2018 & HBEL reports',
  },
  {
    value: '6 Verticals',
    label: 'Pharma, devices, nutraceuticals, herbals, cosmetics & agro',
  },
];

const REASONS = [
  {
    number: '01',
    title: 'Transparency & realistic timelines',
    body: 'We believe in clear communication, dependable scheduling, and accurate regulatory submissions rather than overstated promises.',
  },
  {
    number: '02',
    title: 'Integrated lifecycle partnership',
    body: 'Our scientists collaborate at each stage of molecule and device development so research strategy aligns with regulatory milestones.',
  },
  {
    number: '03',
    title: 'Data & regulatory discipline',
    body: 'Our team combines scientific, regulatory, data management, and analytics skills to produce consistent, audit-ready deliverables.',
  },
  {
    number: '04',
    title: 'Ethics & strict confidentiality',
    body: 'Smart work and quality form our operating DNA, supported by strong professional ethics and careful handling of sponsor data.',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const featuredServices = SERVICES.slice(0, 4);

  return (
    <>
      <section className="bg-white border-b border-[#DCE4EA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-[13px] font-medium text-[#0E668A] tracking-[0.01em] mb-4">
                <span>{COMPANY_INFO.legalName}</span>
                <span aria-hidden="true" className="mx-1.5 text-[#9BB0BE]">·</span>
                <span className="whitespace-nowrap">Bengaluru, India</span>
              </p>

              <h1 className="balance-text font-display text-[clamp(2.15rem,3.9vw,3.3rem)] font-bold leading-[1.09] tracking-[-0.025em] text-[#09354B]">
                Clinical research, toxicology, and regulatory consulting from bench to market.
              </h1>

              <p className="mt-5 text-[16px] leading-[1.65] text-[#465866] max-w-[54ch]">
                Full-service scientific and regulatory consulting for pharmaceuticals, medical
                devices, nutraceuticals, herbal substances, cosmetics, and agrochemicals—built on
                transparency, accurate submissions, and effective strategy.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <AppLink
                  to="/services"
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-medium text-white bg-[#0A4D6E] hover:bg-[#09354B] rounded-md transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] focus-visible:ring-offset-2"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </AppLink>

                <AppLink
                  to="/contact"
                  onNavigate={onNavigate}
                  className="inline-flex items-center px-5 py-3 text-[14px] font-medium text-[#09354B] bg-white hover:bg-[#F1F6F9] border border-[#C6D2DB] rounded-md transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E]"
                >
                  Contact Us
                </AppLink>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="relative w-full min-h-[280px] sm:min-h-[360px] lg:min-h-[420px] rounded-lg overflow-hidden bg-[#EAF1F5] border border-[#DCE4EA]">
                {!heroImgFailed ? (
                  <img
                    src={ASSETS.heroLab}
                    alt="Modern pharmaceutical and clinical research laboratory in natural morning light"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#09354B] text-white">
                    <FlaskConical className="w-10 h-10 mb-3 opacity-80" aria-hidden="true" />
                    <p className="font-display text-lg font-semibold">{COMPANY_INFO.name}</p>
                    <p className="mt-1 text-sm text-white/75">
                      Clinical Trials · Regulatory Affairs · Toxicology &amp; PDE
                    </p>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#072230]/80 via-[#072230]/35 to-transparent"
                />
                <p className="absolute bottom-4 left-5 right-5 text-[13px] font-medium text-white/95 leading-snug">
                  Dossier preparation, PDE monographs, ICH-GCP trial management, quality systems,
                  and global market access support.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#DCE4EA] bg-[#F8FAFB]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {CREDENTIALS.map((item) => (
              <div key={item.value} className="flex flex-col">
                <span className="font-display text-[17px] font-semibold text-[#09354B] tab-nums">
                  {item.value}
                </span>
                <span className="mt-1 text-[13px] leading-[1.45] text-[#465866]">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F8FAFB] border-b border-[#DCE4EA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#0E668A] mb-2">Overview</p>
            <h2 className="balance-text font-display text-[clamp(1.65rem,2.5vw,2.2rem)] font-bold tracking-[-0.02em] text-[#09354B] leading-[1.18]">
              Multidisciplinary expertise across regulated life sciences
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-4 text-[15.5px] leading-[1.7] text-[#465866]">
            <p>
              Founded in 2017 in Bengaluru, India, {COMPANY_INFO.legalName} was established on the
              premise that medical devices, pharmaceuticals, nutraceuticals, agrochemicals, and
              herbal substances require disciplined scientific evidence and dependable regulatory
              execution.
            </p>
            <p>
              We work as a client-focused, flexible, and cost-effective partner—combining clinical
              research, pre-clinical strategy, toxicology reporting, quality management systems,
              and regulatory dossier authoring to support product lifecycles responsibly.
            </p>
            <AppLink
              to="/about"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 pt-2 text-[14px] font-medium text-[#0A4D6E] hover:text-[#072230] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] rounded-sm"
            >
              <span>Learn more about us</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </AppLink>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white border-b border-[#DCE4EA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#DCE4EA]">
            <div className="max-w-xl">
              <p className="text-[13px] font-medium text-[#0E668A] mb-2">Core Capabilities</p>
              <h2 className="balance-text font-display text-[clamp(1.65rem,2.5vw,2.2rem)] font-bold tracking-[-0.02em] text-[#09354B] leading-[1.18]">
                Key consulting services
              </h2>
            </div>
            <AppLink
              to="/services"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0A4D6E] hover:text-[#072230] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] rounded-sm"
            >
              <span>View all 8 services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </AppLink>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredServices.map((service) => (
              <div
                key={service.id}
                className="bg-[#F8FAFB] border border-[#DCE4EA] rounded-lg p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-[12px] font-medium text-[#0E668A]">{service.categoryLabel}</p>
                  <h3 className="mt-2 font-display text-[19px] font-semibold tracking-[-0.015em] text-[#09354B]">
                    {service.index}. {service.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#465866]">
                    {service.summary}
                  </p>
                </div>
                <p className="mt-5 pt-4 border-t border-[#DCE4EA]/80 text-[12px] font-mono text-[#647685]">
                  {service.standards.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F8FAFB] border-b border-[#DCE4EA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#DCE4EA]">
            <div className="max-w-xl">
              <p className="text-[13px] font-medium text-[#0E668A] mb-2">Sectors</p>
              <h2 className="balance-text font-display text-[clamp(1.65rem,2.5vw,2.2rem)] font-bold tracking-[-0.02em] text-[#09354B] leading-[1.18]">
                Industries served
              </h2>
            </div>
            <AppLink
              to="/industries"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0A4D6E] hover:text-[#072230] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] rounded-sm"
            >
              <span>Explore industries</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </AppLink>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDUSTRIES.map((industry) => (
              <div
                key={industry.id}
                className="bg-white border border-[#DCE4EA] rounded-lg p-5 flex flex-col justify-between"
              >
                <div>
                  <p className="text-[12px] font-mono text-[#647685] tab-nums">{industry.visualCode}</p>
                  <h3 className="mt-1.5 font-display text-[17.5px] font-semibold text-[#09354B]">
                    {industry.name}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[#465866]">
                    {industry.shortDesc}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-[#EDF2F5] text-[12px] text-[#647685]">
                  {industry.scope.slice(0, 3).join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#072230] text-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-[13px] font-medium text-[#A6BDCB] mb-2">Market Access</p>
              <h2 className="balance-text font-display text-[clamp(1.65rem,2.5vw,2.2rem)] font-bold tracking-[-0.02em] text-white leading-[1.18]">
                Regulatory pathways across domestic and global agencies
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-[#CBD8E0] max-w-[54ch]">
                We support product classification, technical dossier compilation, licensing
                coordination, and export certification across authorities in India, Europe, and the
                United States.
              </p>
              <AppLink
                to="/market-access"
                onNavigate={onNavigate}
                className="mt-7 inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-medium text-[#072230] bg-white hover:bg-[#E4F0F5] rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>View Market Access Capabilities</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </AppLink>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              {REGULATORY_AUTHORITIES.map((auth) => (
                <div
                  key={auth.id}
                  className="p-4 border border-white/15 rounded-lg bg-white/[0.03]"
                >
                  <p className="font-display text-[17px] font-bold text-white">{auth.acronym}</p>
                  <p className="mt-1 text-[12px] font-mono text-[#A6BDCB]">{auth.regionLabel}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white border-b border-[#DCE4EA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-xl mb-10">
            <p className="text-[13px] font-medium text-[#0E668A] mb-2">Why Choose Us</p>
            <h2 className="balance-text font-display text-[clamp(1.65rem,2.5vw,2.2rem)] font-bold tracking-[-0.02em] text-[#09354B] leading-[1.18]">
              Reasons to work with {COMPANY_INFO.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 border-t border-[#DCE4EA] pt-8">
            {REASONS.map((reason) => (
              <div key={reason.number} className="flex flex-col">
                <span className="font-mono text-[12px] text-[#0E668A] tab-nums">{reason.number}</span>
                <h3 className="mt-1.5 font-display text-[18px] font-semibold text-[#09354B]">
                  {reason.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#465866] max-w-[54ch]">
                  {reason.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F1F6F9]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="balance-text font-display text-[clamp(1.5rem,2.3vw,2rem)] font-bold tracking-[-0.02em] text-[#09354B]">
              Speak with our scientific and regulatory team
            </h2>
            <p className="mt-2 text-[15px] leading-[1.6] text-[#465866]">
              Reach our Bengaluru advisory office directly by telephone or email to discuss your
              product development and compliance needs.
            </p>
          </div>
          <AppLink
            to="/contact"
            onNavigate={onNavigate}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-[14px] font-medium text-white bg-[#0A4D6E] hover:bg-[#09354B] rounded-md transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] focus-visible:ring-offset-2"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </AppLink>
        </div>
      </section>
    </>
  );
}
