import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  FileCheck2,
  FlaskConical,
  Globe2,
  GraduationCap,
  ShieldCheck,
  Sprout,
} from 'lucide-react';
import { AppLink } from '../components/AppLink';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type AppRoute,
  type ServiceCategory,
} from '../data/pharexcelData';
import { filterServicesByCategory } from '../utils/consulting';

interface ServicesPageProps {
  onNavigate: (route: AppRoute) => void;
}

const SERVICE_ICONS: Record<string, typeof FlaskConical> = {
  'clinical-research': FlaskConical,
  'regulatory-affairs': FileCheck2,
  'toxicology-pde': ShieldCheck,
  'quality-systems': ClipboardCheck,
  'market-access': Globe2,
  'marketing-evidence': BookOpen,
  'preclinical-plant': Sprout,
  'capability-training': GraduationCap,
};

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const filteredServices = filterServicesByCategory(SERVICES, activeCategory);

  return (
    <>
      <section className="bg-white border-b border-[#DCE4EA] py-14 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <p className="text-[13px] font-medium text-[#0E668A] mb-3">Services</p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="balance-text font-display text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#09354B]">
                Scientific &amp; regulatory consulting services
              </h1>
              <p className="mt-4 text-[15.5px] leading-[1.68] text-[#465866] max-w-[62ch]">
                Pharexcel Consulting delivers structured research, dossier preparation, toxicology
                evaluations, quality systems, global market access support, evidence studies, and
                training across regulated product categories.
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

          <div
            role="tablist"
            aria-label="Filter consulting services by discipline"
            className="mt-10 flex items-center gap-1.5 overflow-x-auto pb-1"
          >
            <div className="inline-flex items-center gap-1 p-1 bg-[#EBF1F5] rounded-lg min-w-max">
              {SERVICE_CATEGORIES.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category.id)}
                    className={`px-3.5 py-2 text-[13px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] ${
                      isActive
                        ? 'bg-white text-[#09354B] shadow-xs'
                        : 'text-[#465866] hover:text-[#09354B]'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F8FAFB]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="mb-6 flex items-center justify-between text-[13px] text-[#647685] tab-nums">
            <span>Showing {filteredServices.length} of {SERVICES.length} practice areas</span>
          </div>

          <div className="space-y-6">
            {filteredServices.map((service) => {
              const Icon = SERVICE_ICONS[service.id] ?? FlaskConical;
              return (
                <article
                  key={service.id}
                  id={service.id}
                  className="bg-white border border-[#DCE4EA] rounded-lg p-6 sm:p-8"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
                    <div className="lg:col-span-5">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-md bg-[#F1F6F9] border border-[#DCE4EA] flex items-center justify-center text-[#0A4D6E] shrink-0">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <span className="text-[12.5px] font-medium text-[#0E668A]">
                          {service.categoryLabel}
                        </span>
                      </div>

                      <h2 className="font-display text-[22px] sm:text-[24px] font-bold tracking-[-0.02em] text-[#09354B] leading-[1.24]">
                        {service.index}. {service.title}
                      </h2>

                      <p className="mt-3 text-[15px] leading-[1.65] text-[#465866]">
                        {service.description}
                      </p>

                      <div className="mt-5 pt-4 border-t border-[#EDF2F5] space-y-2 text-[13px]">
                        <p className="text-[#465866]">
                          <strong className="font-medium text-[#09354B]">Standards: </strong>
                          <span className="font-mono text-[#465866]">{service.standards.join(' · ')}</span>
                        </p>
                        <p className="text-[#465866]">
                          <strong className="font-medium text-[#09354B]">Sectors: </strong>
                          {service.sectors.join(' · ')}
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-7 flex flex-col justify-between bg-[#F8FAFB] border border-[#EDF2F5] rounded-lg p-5 sm:p-6">
                      <div>
                        <h3 className="font-display text-[14px] font-semibold text-[#09354B] mb-3">
                          Key Activities &amp; Deliverables
                        </h3>
                        <ul className="space-y-2.5">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="text-[14.5px] leading-[1.55] text-[#2A3B47] flex items-start gap-2.5"
                            >
                              <span aria-hidden="true" className="text-[#0E668A] select-none">—</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[#DCE4EA]/80 flex justify-end">
                        <AppLink
                          to="/contact"
                          onNavigate={onNavigate}
                          className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#0A4D6E] hover:text-[#072230] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] rounded-sm"
                        >
                          <span>Contact Us about this service</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </AppLink>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
