import { useState } from 'react';
import {
  REGULATORY_AUTHORITIES,
  REGULATORY_REGIONS,
  type RegulatoryRegion,
} from '../data/pharexcelData';
import { filterAuthoritiesByRegion } from '../utils/consulting';

export function MarketAccessSection() {
  const [region, setRegion] = useState<RegulatoryRegion>('all');
  const authorities = filterAuthoritiesByRegion(REGULATORY_AUTHORITIES, region);

  return (
    <section
      id="market-access"
      className="py-16 lg:py-24 bg-[#072230] text-white"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/15">
          <div className="max-w-2xl">
            <h2 className="balance-text font-display text-[clamp(1.75rem,2.8vw,2.45rem)] font-bold tracking-[-0.02em] text-white leading-[1.15]">
              Global market access &amp; regulatory pathways
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#CBD8E0] max-w-[62ch]">
              We align technical dossiers, toxicology assessments, and quality documentation with
              the specific submission frameworks of domestic and international agencies.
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
                    isActive
                      ? 'bg-white text-[#072230]'
                      : 'text-[#D6E3EB] hover:text-white'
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
                <p className="text-[12.5px] font-medium text-[#A6BDCB] tracking-[0.01em]">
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
  );
}
