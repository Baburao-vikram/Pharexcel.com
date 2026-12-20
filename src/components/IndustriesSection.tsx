import { useState } from 'react';
import { ArrowRight, FlaskConical } from 'lucide-react';
import { INDUSTRIES, type ServiceCategory } from '../data/pharexcelData';

interface IndustriesSectionProps {
  onExploreCategory: (category: ServiceCategory) => void;
}

function SectorVisualAccent({ id }: { id: string }) {
  if (id === 'cosmetics') {
    return (
      <svg
        viewBox="0 0 120 40"
        className="w-24 h-8 text-[#0A4D6E]"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="20" cy="20" r="14" stroke="currentColor" strokeWidth="1.25" opacity="0.35" />
        <circle cx="38" cy="20" r="14" stroke="currentColor" strokeWidth="1.25" opacity="0.7" />
        <circle cx="56" cy="20" r="14" stroke="currentColor" strokeWidth="1.25" />
        <line x1="76" y1="20" x2="112" y2="20" stroke="currentColor" strokeWidth="1.25" opacity="0.4" />
      </svg>
    );
  }
  if (id === 'agrochemicals') {
    return (
      <svg
        viewBox="0 0 120 40"
        className="w-24 h-8 text-[#0A4D6E]"
        fill="none"
        aria-hidden="true"
      >
        <path d="M12 32C12 18 24 8 42 8C42 22 30 32 12 32Z" stroke="currentColor" strokeWidth="1.25" />
        <path d="M12 32L34 14" stroke="currentColor" strokeWidth="1.25" opacity="0.6" />
        <line x1="54" y1="26" x2="110" y2="26" stroke="currentColor" strokeWidth="1.25" opacity="0.35" />
        <line x1="54" y1="18" x2="92" y2="18" stroke="currentColor" strokeWidth="1.25" opacity="0.65" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 120 40"
      className="w-24 h-8 text-[#0A4D6E]"
      fill="none"
      aria-hidden="true"
    >
      <rect x="10" y="8" width="24" height="24" rx="2" stroke="currentColor" strokeWidth="1.25" />
      <rect x="22" y="14" width="24" height="18" rx="2" stroke="currentColor" strokeWidth="1.25" opacity="0.65" />
      <line x1="56" y1="14" x2="108" y2="14" stroke="currentColor" strokeWidth="1.25" opacity="0.35" />
      <line x1="56" y1="26" x2="96" y2="26" stroke="currentColor" strokeWidth="1.25" opacity="0.7" />
    </svg>
  );
}

export function IndustriesSection({ onExploreCategory }: IndustriesSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const primaryIndustries = INDUSTRIES.slice(0, 3);
  const secondaryIndustries = INDUSTRIES.slice(3);

  return (
    <section id="industries" className="py-16 lg:py-24 bg-white border-b border-[#DCE4EA]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl pb-10">
          <h2 className="balance-text font-display text-[clamp(1.75rem,2.8vw,2.45rem)] font-bold tracking-[-0.02em] text-[#09354B] leading-[1.15]">
            Industries we serve
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#465866] max-w-[60ch]">
            Tailored regulatory, toxicological, and clinical solutions engineered for regulated
            product manufacturers across six core sectors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {primaryIndustries.map((sector) => {
            const hasFailed = failedImages[sector.id];
            return (
              <article key={sector.id} className="flex flex-col border border-[#DCE4EA] rounded-lg overflow-hidden bg-[#F8FAFB]">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EBF1F5]">
                  {sector.imageUrl && !hasFailed ? (
                    <img
                      src={sector.imageUrl}
                      alt={sector.imageAlt ?? sector.name}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [sector.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0A4D6E] to-[#072230] text-white">
                      <FlaskConical className="w-7 h-7 mb-2 opacity-80" aria-hidden="true" />
                      <span className="font-display text-sm font-medium">{sector.name}</span>
                    </div>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    <p className="text-[12px] font-mono text-[#647685] tab-nums">{sector.visualCode}</p>
                    <h3 className="mt-1.5 font-display text-[19px] font-semibold tracking-[-0.01em] text-[#09354B]">
                      {sector.name}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#465866]">
                      {sector.shortDesc}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#EDF2F5] flex flex-col gap-3">
                    <p className="text-[12.5px] text-[#647685] leading-relaxed">
                      {sector.scope.join(' · ')}
                    </p>
                    <button
                      type="button"
                      onClick={() => onExploreCategory(sector.relatedCategory)}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0A4D6E] hover:text-[#072230] self-start cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] rounded-sm"
                    >
                      <span>View relevant services</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {secondaryIndustries.map((sector) => (
            <article
              key={sector.id}
              className="p-6 border border-[#DCE4EA] rounded-lg bg-[#F8FAFB] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <SectorVisualAccent id={sector.id} />
                  <span className="text-[12px] font-mono text-[#647685] tab-nums">{sector.visualCode}</span>
                </div>
                <h3 className="font-display text-[18px] font-semibold tracking-[-0.01em] text-[#09354B]">
                  {sector.name}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#465866]">
                  {sector.shortDesc}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#DCE4EA]/80 flex flex-col gap-3">
                <p className="text-[12.5px] text-[#647685] leading-relaxed">
                  {sector.scope.join(' · ')}
                </p>
                <button
                  type="button"
                  onClick={() => onExploreCategory(sector.relatedCategory)}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0A4D6E] hover:text-[#072230] self-start cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] rounded-sm"
                >
                  <span>View relevant services</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
