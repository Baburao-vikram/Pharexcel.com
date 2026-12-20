import { useState } from 'react';
import { Building2 } from 'lucide-react';
import { ASSETS, COMPANY_INFO, COMPANY_PILLARS, type CompanyPillar } from '../data/pharexcelData';

export function AboutSection() {
  const [activePillarId, setActivePillarId] = useState<CompanyPillar['id']>('mission');
  const [imageFailed, setImageFailed] = useState(false);

  const activePillar =
    COMPANY_PILLARS.find((pillar) => pillar.id === activePillarId) ?? COMPANY_PILLARS[0];

  return (
    <section id="about" className="py-16 lg:py-24 bg-[#F8FAFB] border-b border-[#DCE4EA]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-[13px] font-medium text-[#0E668A] mb-3">
              About {COMPANY_INFO.name} <span aria-hidden="true" className="mx-1.5 text-[#9BB0BE]">·</span> Est. {COMPANY_INFO.foundedYear}
            </p>
            <h2 className="balance-text font-display text-[clamp(1.75rem,2.8vw,2.45rem)] font-bold tracking-[-0.02em] text-[#09354B] leading-[1.15]">
              Built on scientific rigor, ethics, and timely execution.
            </h2>

            <div className="mt-5 space-y-4 text-[15px] leading-[1.68] text-[#465866]">
              <p>
                Incorporated in 2017 under MSME in Bengaluru, India,{' '}
                <strong className="font-semibold text-[#0F1E29]">
                  {COMPANY_INFO.legalName}
                </strong>{' '}
                operates as a full-service contract research and regulatory consulting firm serving
                pharmaceuticals, biotech, medical devices, nutraceuticals, cosmetics, herbals, food
                manufacturing, and agrochemicals.
              </p>
              <p>
                From authoring PDE/OEL reports since inception to managing complex clinical
                development programs for biologics and small molecules, we integrate directly with
                sponsor teams—aligning scientific data management, analytics, and regulatory
                submissions with realistic timelines and budgets.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full min-h-[280px] sm:min-h-[340px] rounded-lg overflow-hidden border border-[#DCE4EA] bg-[#EBF1F5]">
              {!imageFailed ? (
                <img
                  src={ASSETS.aboutStudio}
                  alt="Modern life-sciences regulatory consulting conference room with glass windows and marine-blue chairs"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0A4D6E] to-[#072230] text-white">
                  <Building2 className="w-9 h-9 mb-3 opacity-80" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold">{COMPANY_INFO.legalName}</p>
                  <p className="mt-1 text-sm text-white/75">{COMPANY_INFO.location}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 pt-12 border-t border-[#DCE4EA] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <h3 className="font-display text-[19px] font-semibold text-[#09354B]">
              Guiding Principles
            </h3>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#465866]">
              Smart work and quality form our operating DNA—supported by multidisciplinary
              scientists and strict confidentiality standards.
            </p>

            <div
              role="tablist"
              aria-label="Company guiding principles"
              className="mt-6 flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0"
            >
              {COMPANY_PILLARS.map((pillar) => {
                const isActive = pillar.id === activePillarId;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActivePillarId(pillar.id)}
                    className={`px-4 py-2.5 text-left text-[14px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] ${
                      isActive
                        ? 'bg-[#0A4D6E] text-white'
                        : 'text-[#465866] hover:bg-[#EBF1F5] hover:text-[#09354B]'
                    }`}
                  >
                    {pillar.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            aria-label={activePillar.label}
            className="lg:col-span-8 bg-white border border-[#DCE4EA] rounded-lg p-7 sm:p-9 flex flex-col justify-center"
          >
            <p className="text-[12.5px] font-mono text-[#0E668A]">
              Our {activePillar.label}
            </p>
            <h4 className="mt-2 balance-text font-display text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#09354B] leading-[1.25]">
              {activePillar.heading}
            </h4>
            <ul className="mt-6 space-y-3 border-t border-[#EDF2F5] pt-5">
              {activePillar.points.map((point) => (
                <li
                  key={point}
                  className="text-[15px] leading-[1.6] text-[#2A3B47] flex items-start gap-3"
                >
                  <span aria-hidden="true" className="text-[#0E668A] select-none">—</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
