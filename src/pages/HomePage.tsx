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
import { useLanguage } from '../i18n/LanguageContext';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { t } = useLanguage();
  const [heroVideoFailed, setHeroVideoFailed] = useState(false);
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
                <span className="whitespace-nowrap">{t.home.locationShort}</span>
              </p>

              <h1 className="balance-text font-display text-[clamp(2.15rem,3.9vw,3.3rem)] font-bold leading-[1.09] tracking-[-0.025em] text-[#09354B]">
                {t.home.heroTitle}
              </h1>

              <p className="mt-5 text-[16px] leading-[1.65] text-[#465866] max-w-[54ch]">
                {t.home.heroDesc}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <AppLink
                  to="/services"
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-medium text-white bg-[#0A4D6E] hover:bg-[#09354B] rounded-md transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] focus-visible:ring-offset-2"
                >
                  <span>{t.home.exploreServices}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                </AppLink>

                <AppLink
                  to="/contact"
                  onNavigate={onNavigate}
                  className="inline-flex items-center px-5 py-3 text-[14px] font-medium text-[#09354B] bg-white hover:bg-[#F1F6F9] border border-[#C6D2DB] rounded-md transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E]"
                >
                  {t.common.contactUs}
                </AppLink>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="relative w-full min-h-[280px] sm:min-h-[360px] lg:min-h-[420px] rounded-lg overflow-hidden bg-[#EAF1F5] border border-[#DCE4EA]">
                {!heroVideoFailed ? (
                  <video
                    src={ASSETS.heroLabVideo}
                    poster={ASSETS.heroLab}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    aria-label="Researchers working inside a modern pharmaceutical clinical research laboratory"
                    onError={() => setHeroVideoFailed(true)}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                ) : !heroImgFailed ? (
                  <img
                    src={ASSETS.heroLab}
                    alt="Modern pharmaceutical and clinical research laboratory in natural morning light"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#09354B] text-white">
                    <FlaskConical className="w-10 h-10 mb-3 opacity-80" aria-hidden="true" />
                    <p className="font-display text-lg font-semibold">{COMPANY_INFO.name}</p>
                    <p className="mt-1 text-sm text-white/75">
                      {t.home.servicesHeading}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#DCE4EA] bg-[#F8FAFB]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {t.home.credentials.map((item) => (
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
            <p className="text-[13px] font-medium text-[#0E668A] mb-2">{t.home.overviewEyebrow}</p>
            <h2 className="balance-text font-display text-[clamp(1.65rem,2.5vw,2.2rem)] font-bold tracking-[-0.02em] text-[#09354B] leading-[1.18]">
              {t.home.overviewHeading}
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-4 text-[15.5px] leading-[1.7] text-[#465866]">
            <p>{t.home.overviewP1}</p>
            <p>{t.home.overviewP2}</p>
            <AppLink
              to="/about"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 pt-2 text-[14px] font-medium text-[#0A4D6E] hover:text-[#072230] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] rounded-sm"
            >
              <span>{t.home.overviewCta}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            </AppLink>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white border-b border-[#DCE4EA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#DCE4EA]">
            <div className="max-w-xl">
              <p className="text-[13px] font-medium text-[#0E668A] mb-2">{t.home.servicesEyebrow}</p>
              <h2 className="balance-text font-display text-[clamp(1.65rem,2.5vw,2.2rem)] font-bold tracking-[-0.02em] text-[#09354B] leading-[1.18]">
                {t.home.servicesHeading}
              </h2>
            </div>
            <AppLink
              to="/services"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0A4D6E] hover:text-[#072230] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] rounded-sm"
            >
              <span>{t.home.viewAllServices}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            </AppLink>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredServices.map((service) => {
              const s = t.services.items[service.id];
              return (
                <div
                  key={service.id}
                  className="bg-[#F8FAFB] border border-[#DCE4EA] rounded-lg p-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-[12px] font-medium text-[#0E668A]">
                      {s?.categoryLabel ?? service.categoryLabel}
                    </p>
                    <h3 className="mt-2 font-display text-[19px] font-semibold tracking-[-0.015em] text-[#09354B]">
                      {s?.title ?? service.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.6] text-[#465866]">
                      {s?.summary ?? service.summary}
                    </p>
                  </div>
                  <p dir="ltr" className="mt-5 pt-4 border-t border-[#DCE4EA]/80 text-[12px] font-mono text-[#647685] rtl:text-end">
                    {service.standards.join(' · ')}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F8FAFB] border-b border-[#DCE4EA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#DCE4EA]">
            <div className="max-w-xl">
              <p className="text-[13px] font-medium text-[#0E668A] mb-2">{t.home.industriesEyebrow}</p>
              <h2 className="balance-text font-display text-[clamp(1.65rem,2.5vw,2.2rem)] font-bold tracking-[-0.02em] text-[#09354B] leading-[1.18]">
                {t.home.industriesHeading}
              </h2>
            </div>
            <AppLink
              to="/industries"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0A4D6E] hover:text-[#072230] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] rounded-sm"
            >
              <span>{t.home.exploreIndustries}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            </AppLink>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDUSTRIES.map((industry) => {
              const ind = t.industries.items[industry.id];
              return (
                <div
                  key={industry.id}
                  className="bg-white border border-[#DCE4EA] rounded-lg p-5 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-[12px] font-mono text-[#647685] tab-nums">{industry.visualCode}</p>
                    <h3 className="mt-1.5 font-display text-[17.5px] font-semibold text-[#09354B]">
                      {ind?.name ?? industry.name}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.55] text-[#465866]">
                      {ind?.shortDesc ?? industry.shortDesc}
                    </p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-[#EDF2F5] text-[12px] text-[#647685]">
                    {(ind?.scope ?? industry.scope).slice(0, 3).join(' · ')}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#072230] text-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-[13px] font-medium text-[#A6BDCB] mb-2">{t.home.marketAccessEyebrow}</p>
              <h2 className="balance-text font-display text-[clamp(1.65rem,2.5vw,2.2rem)] font-bold tracking-[-0.02em] text-white leading-[1.18]">
                {t.home.marketAccessHeading}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-[#CBD8E0] max-w-[54ch]">
                {t.home.marketAccessDesc}
              </p>
              <AppLink
                to="/market-access"
                onNavigate={onNavigate}
                className="mt-7 inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-medium text-[#072230] bg-white hover:bg-[#E4F0F5] rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{t.home.marketAccessCta}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </AppLink>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              {REGULATORY_AUTHORITIES.map((auth) => {
                const a = t.marketAccess.authorities[auth.id];
                return (
                  <div
                    key={auth.id}
                    className="p-4 border border-white/15 rounded-lg bg-white/[0.03]"
                  >
                    <p dir="ltr" className="font-display text-[17px] font-bold text-white rtl:text-end">
                      {auth.acronym}
                    </p>
                    <p className="mt-1 text-[12px] font-mono text-[#A6BDCB]">
                      {a?.regionLabel ?? auth.regionLabel}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white border-b border-[#DCE4EA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-xl mb-10">
            <p className="text-[13px] font-medium text-[#0E668A] mb-2">{t.home.whyEyebrow}</p>
            <h2 className="balance-text font-display text-[clamp(1.65rem,2.5vw,2.2rem)] font-bold tracking-[-0.02em] text-[#09354B] leading-[1.18]">
              {t.home.whyHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 border-t border-[#DCE4EA] pt-8">
            {t.home.reasons.map((reason) => (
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
              {t.home.finalCtaHeading}
            </h2>
            <p className="mt-2 text-[15px] leading-[1.6] text-[#465866]">
              {t.home.finalCtaDesc}
            </p>
          </div>
          <AppLink
            to="/contact"
            onNavigate={onNavigate}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-[14px] font-medium text-white bg-[#0A4D6E] hover:bg-[#09354B] rounded-md transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] focus-visible:ring-offset-2"
          >
            <span>{t.common.contactUs}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          </AppLink>
        </div>
      </section>
    </>
  );
}
