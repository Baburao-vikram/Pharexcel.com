import { useState } from 'react';
import { ArrowRight, FlaskConical } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import { INDUSTRIES, type AppRoute } from '../data/pharexcelData';
import { useLanguage } from '../i18n/LanguageContext';

interface IndustriesPageProps {
  onNavigate: (route: AppRoute) => void;
}

function SectorVisualAccent({ id }: { id: string }) {
  if (id === 'cosmetics') {
    return (
      <svg viewBox="0 0 120 40" className="w-24 h-8 text-[#0A4D6E]" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="14" stroke="currentColor" strokeWidth="1.25" opacity="0.35" />
        <circle cx="38" cy="20" r="14" stroke="currentColor" strokeWidth="1.25" opacity="0.7" />
        <circle cx="56" cy="20" r="14" stroke="currentColor" strokeWidth="1.25" />
        <line x1="76" y1="20" x2="112" y2="20" stroke="currentColor" strokeWidth="1.25" opacity="0.4" />
      </svg>
    );
  }
  if (id === 'agrochemicals') {
    return (
      <svg viewBox="0 0 120 40" className="w-24 h-8 text-[#0A4D6E]" fill="none" aria-hidden="true">
        <path d="M12 32C12 18 24 8 42 8C42 22 30 32 12 32Z" stroke="currentColor" strokeWidth="1.25" />
        <path d="M12 32L34 14" stroke="currentColor" strokeWidth="1.25" opacity="0.6" />
        <line x1="54" y1="26" x2="110" y2="26" stroke="currentColor" strokeWidth="1.25" opacity="0.35" />
        <line x1="54" y1="18" x2="92" y2="18" stroke="currentColor" strokeWidth="1.25" opacity="0.65" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 40" className="w-24 h-8 text-[#0A4D6E]" fill="none" aria-hidden="true">
      <rect x="10" y="8" width="24" height="24" rx="2" stroke="currentColor" strokeWidth="1.25" />
      <rect x="22" y="14" width="24" height="18" rx="2" stroke="currentColor" strokeWidth="1.25" opacity="0.65" />
      <line x1="56" y1="14" x2="108" y2="14" stroke="currentColor" strokeWidth="1.25" opacity="0.35" />
      <line x1="56" y1="26" x2="96" y2="26" stroke="currentColor" strokeWidth="1.25" opacity="0.7" />
    </svg>
  );
}

export function IndustriesPage({ onNavigate }: IndustriesPageProps) {
  const { t } = useLanguage();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const primaryIndustries = INDUSTRIES.slice(0, 3);
  const secondaryIndustries = INDUSTRIES.slice(3);

  return (
    <>
      <section className="bg-white border-b border-[#DCE4EA] py-14 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <p className="text-[13px] font-medium text-[#0E668A] mb-3">{t.industries.eyebrow}</p>
          <div className="max-w-2xl">
            <h1 className="balance-text font-display text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#09354B]">
              {t.industries.title}
            </h1>
            <p className="mt-4 text-[15.5px] leading-[1.68] text-[#465866] max-w-[60ch]">
              {t.industries.description}
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F8FAFB] border-b border-[#DCE4EA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {primaryIndustries.map((sector) => {
              const hasFailed = failedImages[sector.id];
              const ind = t.industries.items[sector.id];
              return (
                <article
                  key={sector.id}
                  className="flex flex-col border border-[#DCE4EA] rounded-lg overflow-hidden bg-white"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#EBF1F5]">
                    {sector.imageUrl && !hasFailed ? (
                      <img
                        src={sector.imageUrl}
                        alt={sector.imageAlt ?? ind?.name ?? sector.name}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [sector.id]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#09354B] text-white">
                        <FlaskConical className="w-7 h-7 mb-2 opacity-80" aria-hidden="true" />
                        <span className="font-display text-sm font-medium">{ind?.name ?? sector.name}</span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[12px] font-mono text-[#647685] tab-nums">{sector.visualCode}</p>
                      <h2 className="mt-1.5 font-display text-[20px] font-semibold tracking-[-0.015em] text-[#09354B]">
                        {ind?.name ?? sector.name}
                      </h2>
                      <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#465866]">
                        {ind?.shortDesc ?? sector.shortDesc}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#EDF2F5]">
                      <p className="text-[12.5px] text-[#465866] leading-relaxed">
                        {(ind?.scope ?? sector.scope).join(' · ')}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {secondaryIndustries.map((sector) => {
              const ind = t.industries.items[sector.id];
              return (
                <article
                  key={sector.id}
                  className="p-6 border border-[#DCE4EA] rounded-lg bg-white flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <SectorVisualAccent id={sector.id} />
                      <span className="text-[12px] font-mono text-[#647685] tab-nums">{sector.visualCode}</span>
                    </div>
                    <h2 className="font-display text-[19px] font-semibold tracking-[-0.015em] text-[#09354B]">
                      {ind?.name ?? sector.name}
                    </h2>
                    <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#465866]">
                      {ind?.shortDesc ?? sector.shortDesc}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#EDF2F5]">
                    <p className="text-[12.5px] text-[#465866] leading-relaxed">
                      {(ind?.scope ?? sector.scope).join(' · ')}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-[22px] font-bold tracking-[-0.02em] text-[#09354B]">
              {t.industries.ctaHeading}
            </h2>
            <p className="mt-1.5 text-[15px] text-[#465866]">
              {t.industries.ctaDesc}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <AppLink
              to="/services"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-[14px] font-medium text-[#09354B] border border-[#C6D2DB] hover:bg-[#F1F6F9] rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E]"
            >
              {t.common.viewServices}
            </AppLink>
            <AppLink
              to="/contact"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-medium text-white bg-[#0A4D6E] hover:bg-[#09354B] rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E]"
            >
              <span>{t.common.contactUs}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            </AppLink>
          </div>
        </div>
      </section>
    </>
  );
}
