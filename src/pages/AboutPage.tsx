import { useState } from 'react';
import { ArrowRight, Building2 } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import { LeadershipAdvisorySection } from '../components/LeadershipAdvisorySection';
import { ASSETS, COMPANY_INFO, COMPANY_PILLARS, type AppRoute } from '../data/pharexcelData';
import { useLanguage } from '../i18n/LanguageContext';

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { t } = useLanguage();
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <>
      <section className="bg-white border-b border-[#DCE4EA] py-14 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-[13px] font-medium text-[#0E668A] mb-3">
              {t.about.eyebrow} <span aria-hidden="true" className="mx-1.5 text-[#9BB0BE]">·</span> {t.about.estPrefix} {COMPANY_INFO.foundedYear}
            </p>
            <h1 className="balance-text font-display text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#09354B]">
              {t.about.title}
            </h1>
            <p className="mt-5 text-[15.5px] leading-[1.7] text-[#465866] max-w-[54ch]">
              {t.about.introBeforeLegal}
              <strong className="font-semibold text-[#0F1E29]">{COMPANY_INFO.legalName}</strong>
              {t.about.introAfterLegal}
            </p>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full min-h-[260px] sm:min-h-[340px] rounded-lg overflow-hidden border border-[#DCE4EA] bg-[#EBF1F5]">
              {!imageFailed ? (
                <img
                  src={ASSETS.aboutStudio}
                  alt="Pharexcel Consulting conference room interior with daylight windows and marine-blue seating"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#09354B] text-white">
                  <Building2 className="w-9 h-9 mb-3 opacity-80" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold">{COMPANY_INFO.legalName}</p>
                  <p className="mt-1 text-sm text-white/75">{t.common.location}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F8FAFB] border-b border-[#DCE4EA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[24px] font-bold tracking-[-0.02em] text-[#09354B]">
              {t.about.whoHeading}
            </h2>
            <div className="mt-4 space-y-4 text-[15px] leading-[1.7] text-[#465866]">
              {t.about.whoParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-display text-[24px] font-bold tracking-[-0.02em] text-[#09354B]">
              {t.about.approachHeading}
            </h2>
            <div className="mt-4 space-y-4 text-[15px] leading-[1.7] text-[#465866]">
              {t.about.approachParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="leadership" className="py-16 lg:py-20 bg-white border-b border-[#DCE4EA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <h2 className="font-display text-[26px] sm:text-[30px] font-bold tracking-[-0.02em] text-[#09354B]">
              {t.about.leadershipHeading}
            </h2>
            <AppLink
              to="/leadership"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0A4D6E] hover:text-[#072230] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] rounded-sm"
            >
              <span>{t.about.viewDedicatedPage}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            </AppLink>
          </div>
          <LeadershipAdvisorySection />
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F8FAFB] border-b border-[#DCE4EA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-xl mb-10">
            <h2 className="font-display text-[26px] font-bold tracking-[-0.02em] text-[#09354B]">
              {t.about.pillarsHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COMPANY_PILLARS.map((pillar) => {
              const p = t.about.pillars[pillar.id];
              return (
                <article
                  key={pillar.id}
                  className="p-7 border border-[#DCE4EA] rounded-lg bg-white"
                >
                  <p className="text-[12.5px] font-mono text-[#0E668A]">
                    {t.about.pillarPrefix ? `${t.about.pillarPrefix} ${p.label}` : p.label}
                  </p>
                  <h3 className="mt-2 font-display text-[20px] font-semibold tracking-[-0.015em] text-[#09354B] leading-[1.3]">
                    {p.heading}
                  </h3>
                  <ul className="mt-4 pt-4 border-t border-[#EDF2F5] space-y-2.5">
                    {p.points.map((point) => (
                      <li
                        key={point}
                        className="text-[14.5px] leading-[1.6] text-[#2A3B47] flex items-start gap-2.5"
                      >
                        <span aria-hidden="true" className="text-[#0E668A] select-none">—</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[26px] font-bold tracking-[-0.02em] text-[#09354B]">
              {t.about.capabilitiesHeading}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#465866]">
              {t.about.capabilitiesDesc}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <AppLink
                to="/services"
                onNavigate={onNavigate}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-medium text-white bg-[#0A4D6E] hover:bg-[#09354B] rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E]"
              >
                <span>{t.common.viewServices}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </AppLink>
              <AppLink
                to="/contact"
                onNavigate={onNavigate}
                className="inline-flex items-center px-5 py-2.5 text-[14px] font-medium text-[#09354B] bg-white hover:bg-[#EBF1F5] border border-[#C6D2DB] rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E]"
              >
                {t.common.contactUs}
              </AppLink>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#DCE4EA] rounded-lg p-7">
            <ul className="divide-y divide-[#EDF2F5]">
              {t.about.capabilitiesList.map((item) => (
                <li
                  key={item}
                  className="py-3.5 first:pt-0 last:pb-0 text-[15px] leading-[1.55] text-[#2A3B47] flex items-start gap-3"
                >
                  <span aria-hidden="true" className="text-[#0E668A] select-none">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
