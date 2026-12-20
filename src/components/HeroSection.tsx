import { useState } from 'react';
import { ArrowRight, FlaskConical } from 'lucide-react';
import { ASSETS, COMPANY_INFO } from '../data/pharexcelData';

interface HeroSectionProps {
  onBookConsultation: () => void;
}

const CREDENTIALS = [
  {
    value: 'Since 2017',
    label: 'Incorporated under MSME in Bengaluru, India',
  },
  {
    value: 'ICH-GCP / GLP',
    label: 'Strict compliance across clinical and pre-clinical data',
  },
  {
    value: 'ISO & PDE',
    label: 'ISO 13485:2016, ISO 10993-2018 & HBEL monographs',
  },
  {
    value: '6 Verticals',
    label: 'Pharma, devices, nutraceuticals, herbals, cosmetics & agro',
  },
];

export function HeroSection({ onBookConsultation }: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="top" className="bg-white border-b border-[#DCE4EA]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-[13px] font-medium text-[#0E668A] tracking-[0.01em] mb-4">
              <span>{COMPANY_INFO.legalName}</span>
              <span aria-hidden="true" className="mx-1.5 text-[#9BB0BE]">·</span>
              <span className="whitespace-nowrap">Bengaluru, India</span>
            </p>

            <h1 className="balance-text font-display text-[clamp(2.2rem,3.9vw,3.35rem)] font-bold leading-[1.09] tracking-[-0.025em] text-[#09354B]">
              Clinical research, toxicology, and regulatory clarity from bench to market.
            </h1>

            <p className="mt-5 text-[16px] leading-[1.65] text-[#465866] max-w-[54ch]">
              Full-service consulting for pharmaceuticals, medical devices, nutraceuticals, herbal
              substances, cosmetics, and agrochemicals—built on transparency, realistic timelines,
              and audit-ready submissions.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookConsultation}
                className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-medium text-white bg-[#0A4D6E] hover:bg-[#09354B] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] focus-visible:ring-offset-2"
              >
                <span>Schedule Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#services"
                className="inline-flex items-center px-1 py-1.5 text-[14px] font-medium text-[#09354B] border-b border-[#09354B]/35 hover:border-[#09354B] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] rounded-sm"
              >
                Explore Services
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[280px] sm:min-h-[360px] lg:min-h-[420px] rounded-lg overflow-hidden bg-[#EAF1F5] border border-[#DCE4EA]">
              {!imageFailed ? (
                <img
                  src={ASSETS.heroLab}
                  alt="Modern pharmaceutical and clinical research laboratory with volumetric flasks in natural morning light"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0A4D6E] to-[#072230] text-white">
                  <FlaskConical className="w-10 h-10 mb-3 opacity-80" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold">Pharexcel Scientific Advisory</p>
                  <p className="mt-1 text-sm text-white/75 max-w-xs">
                    Clinical Trials · Regulatory Affairs · Toxicology &amp; PDE
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#072230]/75 via-[#072230]/30 to-transparent"
              />
              <p className="absolute bottom-4 left-5 right-5 text-[13px] font-medium text-white/95 leading-snug">
                End-to-end dossier authoring, PDE monographs, ICH-GCP trial oversight, and global
                market access approvals.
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
  );
}
