import { ArrowUpRight } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategory,
  type ServiceOffering,
} from '../data/pharexcelData';
import { filterServicesByCategory } from '../utils/consulting';

interface ServicesSectionProps {
  activeCategory: ServiceCategory;
  onCategoryChange: (category: ServiceCategory) => void;
  onSelectService: (service: ServiceOffering) => void;
}

export function ServicesSection({
  activeCategory,
  onCategoryChange,
  onSelectService,
}: ServicesSectionProps) {
  const filteredServices = filterServicesByCategory(SERVICES, activeCategory);

  return (
    <section id="services" className="py-16 lg:py-24 bg-[#F8FAFB] border-b border-[#DCE4EA]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DCE4EA]">
          <div className="max-w-2xl">
            <h2 className="balance-text font-display text-[clamp(1.75rem,2.8vw,2.45rem)] font-bold tracking-[-0.02em] text-[#09354B] leading-[1.15]">
              Scientific &amp; regulatory capabilities
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#465866] max-w-[62ch]">
              Pharexcel integrates with sponsor teams across every phase of molecule and device
              development—delivering precise data, compliant dossiers, and practical execution.
            </p>
          </div>
          <p className="text-[13px] text-[#647685] tab-nums shrink-0">
            Showing {filteredServices.length} of {SERVICES.length} practice areas
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter consulting services by discipline"
          className="mt-6 flex items-center gap-1.5 overflow-x-auto pb-2"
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
                  onClick={() => onCategoryChange(category.id)}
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

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredServices.map((service) => {
            const isFeaturedWide = activeCategory === 'all' && service.featured;
            return (
              <article
                key={service.id}
                className={`group bg-white border border-[#DCE4EA] hover:border-[#0A4D6E]/60 rounded-lg p-6 flex flex-col justify-between transition-colors ${
                  isFeaturedWide ? 'lg:col-span-2 bg-[#FFFFFF]' : 'lg:col-span-1'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 text-[12px] text-[#647685]">
                    <span className="font-medium text-[#0E668A] truncate">{service.categoryLabel}</span>
                  </div>

                  <h3 className="mt-2 font-display text-[20px] font-semibold leading-[1.28] tracking-[-0.015em] text-[#09354B]">
                    {service.index}. {service.title}
                  </h3>

                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#465866] max-w-[60ch]">
                    {service.summary}
                  </p>

                  <ul className="mt-5 space-y-1.5 border-t border-[#EDF2F5] pt-4">
                    {service.deliverables.slice(0, isFeaturedWide ? 4 : 3).map((item) => (
                      <li key={item} className="text-[13.5px] leading-[1.45] text-[#2A3B47] flex items-start gap-2.5">
                        <span aria-hidden="true" className="text-[#0E668A] mt-[1px] select-none">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[#EDF2F5] flex items-center justify-between gap-4">
                  <p className="text-[12px] font-mono text-[#647685] truncate">
                    {service.standards.slice(0, 3).join(' · ')}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    aria-label={`View scope and deliverables for ${service.title}`}
                    className="inline-flex items-center gap-1 text-[13px] font-medium text-[#0A4D6E] hover:text-[#072230] whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] rounded-sm"
                  >
                    <span>View scope</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
