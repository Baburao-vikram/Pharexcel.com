import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import {
  REGULATORY_AUTHORITIES,
  REGULATORY_REGIONS,
  type AppRoute,
  type RegulatoryRegion,
} from '../data/pharexcelData';
import { useLanguage } from '../i18n/LanguageContext';
import { filterAuthoritiesByRegion } from '../utils/consulting';

interface MarketAccessPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function MarketAccessPage({ onNavigate }: MarketAccessPageProps) {
  const { t } = useLanguage();
  const [region, setRegion] = useState<RegulatoryRegion>('all');
  const authorities = filterAuthoritiesByRegion(REGULATORY_AUTHORITIES, region);
  const countText = t.marketAccess.authoritiesCountTemplate
    .replace('{count}', String(authorities.length))
    .replace('{total}', String(REGULATORY_AUTHORITIES.length));

  return (
    <>
      <section className="bg-white border-b border-[#DCE4EA] py-14 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <p className="text-[13px] font-medium text-[#0E668A] mb-3">{t.marketAccess.eyebrow}</p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="balance-text font-display text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#09354B]">
                {t.marketAccess.title}
              </h1>
              <p className="mt-4 text-[15.5px] leading-[1.68] text-[#465866] max-w-[62ch]">
                {t.marketAccess.description}
              </p>
            </div>
            <AppLink
              to="/contact"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-medium text-white bg-[#0A4D6E] hover:bg-[#09354B] rounded-md transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E]"
            >
              <span>{t.common.contactUs}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            </AppLink>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.marketAccess.pillars.map((pillar) => (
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
                {t.marketAccess.authoritiesHeading}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#CBD8E0] max-w-[60ch]">
                {t.marketAccess.authoritiesDesc}
              </p>
            </div>
            <p className="text-[13px] font-mono text-[#A6BDCB] tab-nums shrink-0">
              {countText}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.marketAccess.filterAria}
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
                    {t.marketAccess.regions[item.id]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 border-t border-white/15 divide-y divide-white/12">
            {authorities.map((authority) => {
              const a = t.marketAccess.authorities[authority.id];
              return (
                <div
                  key={authority.id}
                  className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start"
                >
                  <div className="lg:col-span-3">
                    <p dir="ltr" className="font-display text-[20px] font-bold tracking-[-0.01em] text-white rtl:text-end">
                      {authority.acronym}
                    </p>
                    <p className="mt-1 text-[12.5px] font-mono text-[#A6BDCB]">
                      {a?.regionLabel ?? authority.regionLabel}
                    </p>
                  </div>

                  <div className="lg:col-span-6">
                    <h3 dir="ltr" className="font-display text-[15.5px] font-semibold text-[#F1F6F9] rtl:text-end">
                      {a?.fullName ?? authority.fullName}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-[#CBD8E0]">
                      {a?.scope ?? authority.scope}
                    </p>
                  </div>

                  <div className="lg:col-span-3 lg:text-end">
                    <p className="text-[12.5px] font-medium text-[#A6BDCB]">
                      {a?.jurisdiction ?? authority.jurisdiction}
                    </p>
                    <p className="mt-1.5 text-[12.5px] text-[#E4F0F5]/85 leading-relaxed">
                      {(a?.pathways ?? authority.pathways).join(' · ')}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
