import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import {
  REGULATORY_AUTHORITIES,
  REGULATORY_REGIONS,
  type AppRoute,
  type RegulatoryRegion,
} from '../data/pharexcelData';
import { filterAuthoritiesByRegion } from '../utils/consulting';

interface MarketAccessPageProps {
  onNavigate: (route: AppRoute) => void;
}

const MARKET_ACCESS_PILLARS = [
  {
    index: '01',
    title: 'Regulatory strategy',
    description:
      'Product classification, pathway assessment, and dossier planning aligned with domestic and international agency requirements prior to submission.',
  },
  {
    index: '02',
    title: 'Market entry support',
    description:
      'Dossier compilation, submission coordination, and licensing assistance across CDSCO, FSSAI, CIB, AYUSH, USFDA, CE marking, EMA, and EFSA.',
  },
  {
    index: '03',
    title: 'Commercialization & export documentation',
    description:
      'Preparation of Free Sales Certificates (FSC), pharma export documentation, and compliance files supporting cross-border product launches.',
  },
  {
    index: '04',
    title: 'Post-market & related consulting',
    description:
      'Post-Marketing Surveillance (PMS) studies, patient registries, real-world evidence studies, PDE/OEL reports, and ISO quality system readiness.',
  },
];

export function MarketAccessPage({ onNavigate }: MarketAccessPageProps) {
  const [region, setRegion] = useState<RegulatoryRegion>('all');
  const authorities = filterAuthoritiesByRegion(REGULATORY_AUTHORITIES, region);

  return (
    <>
      <section className="bg-white border-b border-[#DCE4EA] py-14 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <p className="text-[13px] font-medium text-[#0E668A] mb-3">Market Access</p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="balance-text font-display text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#09354B]">
                Market access, regulatory strategy &amp; commercial entry
              </h1>
              <p className="mt-4 text-[15.5px] leading-[1.68] text-[#465866] max-w-[62ch]">
                Navigating domestic and international regulatory bodies requires structured
                documentation, clear timelines, and accurate technical data. Pharexcel supports
                submission preparation and compliance coordination—noting that final approvals
                always remain the determination of the respective regulatory authority.
              </p>
            </div>
            <AppLink
              to="/contact"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-medium text-white bg-[#0A4D6E] hover:bg-[#09354B] rounded-md transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E]"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </AppLink>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {MARKET_ACCESS_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="p-6 border border-[#DCE4EA] rounded-lg bg-[#F8FAFB]"
              >
                <p className="text-[12px] font-mono text-[#0E668A] tab-nums">{pillar.index}</p>
                <h2 className="mt-1.5 font-display text-[19px] font-semibold text-[#09354B]">
                  {pillar.title}
                </h2>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#465866]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#072230] text-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/15">
            <div className="max-w-2xl">
              <h2 className="balance-text font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold tracking-[-0.02em] text-white leading-[1.15]">
                Regulatory authorities &amp; frameworks
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#CBD8E0] max-w-[60ch]">
                Filter by region to review the regulatory agencies and export documentation
                supported by Pharexcel Consulting.
              </p>
            </div>
            <p className="text-[13px] font-mono text-[#A6BDCB] tab-nums shrink-0">
              {authorities.length} of {REGULATORY_AUTHORITIES.length} authorities
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter regulatory authorities by region"
            className="mt-6 flex items-center gap-1.5 overflow-x-auto pb-2"
          >
            <div className="inline-flex items-center gap-1 p-1 bg-white/10 rounded-lg min-w-max">
              {REGULATORY_REGIONS.map((item) => {
                const isActive = region === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setRegion(item.id)}
                    className={`px-3.5 py-2 text-[13px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      isActive ? 'bg-white text-[#072230]' : 'text-[#D6E3EB] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 border-t border-white/15 divide-y divide-white/12">
            {authorities.map((authority) => (
              <div
                key={authority.id}
                className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start"
              >
                <div className="lg:col-span-3">
                  <p className="font-display text-[20px] font-bold tracking-[-0.01em] text-white">
                    {authority.acronym}
                  </p>
                  <p className="mt-1 text-[12.5px] font-mono text-[#A6BDCB]">
                    {authority.regionLabel}
                  </p>
                </div>

                <div className="lg:col-span-6">
                  <h3 className="font-display text-[15.5px] font-semibold text-[#F1F6F9]">
                    {authority.fullName}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[#CBD8E0]">
                    {authority.scope}
                  </p>
                </div>

                <div className="lg:col-span-3 lg:text-right">
                  <p className="text-[12.5px] font-medium text-[#A6BDCB]">
                    {authority.jurisdiction}
                  </p>
                  <p className="mt-1.5 text-[12.5px] text-[#E4F0F5]/85 leading-relaxed">
                    {authority.pathways.join(' · ')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
