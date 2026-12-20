import { useEffect, useRef } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { ServiceOffering } from '../data/pharexcelData';

interface ServiceDetailDialogProps {
  service: ServiceOffering | null;
  onClose: () => void;
  onInquire: (serviceId: string) => void;
}

export function ServiceDetailDialog({
  service,
  onClose,
  onInquire,
}: ServiceDetailDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (service) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [service]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (e: Event) => {
      e.preventDefault();
      onClose();
    };

    dialog.addEventListener('cancel', handleCancel);
    return () => dialog.removeEventListener('cancel', handleCancel);
  }, [onClose]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClick={handleBackdropClick}
      aria-labelledby="service-dialog-title"
      className="backdrop:bg-[#072230]/55 bg-transparent p-4 sm:p-6 max-w-2xl w-full m-auto rounded-xl focus:outline-none"
    >
      {service && (
        <div className="bg-white rounded-xl border border-[#DCE4EA] shadow-xl overflow-hidden">
          <div className="px-6 sm:px-8 pt-6 pb-5 border-b border-[#DCE4EA] flex items-start justify-between gap-4">
            <div>
              <p className="text-[12px] font-mono text-[#0E668A] tab-nums">
                {service.index} <span aria-hidden="true" className="mx-1.5 text-[#9BB0BE]">·</span> {service.categoryLabel}
              </p>
              <h2
                id="service-dialog-title"
                className="mt-2 font-display text-[22px] sm:text-[24px] font-bold tracking-[-0.02em] text-[#09354B] leading-snug"
              >
                {service.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close service details"
              className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#465866] hover:text-[#09354B] hover:bg-[#F1F6F9] transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="px-6 sm:px-8 py-6 space-y-6 max-h-[65vh] overflow-y-auto">
            <p className="text-[15px] leading-[1.65] text-[#2A3B47]">{service.description}</p>

            <div>
              <h3 className="font-display text-[14px] font-semibold text-[#09354B] mb-3">
                Core Deliverables
              </h3>
              <ul className="space-y-2 border-t border-[#EDF2F5] pt-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="text-[14.5px] leading-[1.55] text-[#2A3B47] flex items-start gap-2.5">
                    <span aria-hidden="true" className="text-[#0E668A] font-medium select-none">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#EDF2F5]">
              <div>
                <h3 className="font-display text-[13px] font-semibold text-[#09354B] mb-1.5">
                  Applicable Standards &amp; Authorities
                </h3>
                <p className="text-[13px] font-mono text-[#465866] leading-relaxed flex flex-wrap gap-x-2 gap-y-0.5">
                  {service.standards.map((std, idx) => (
                    <span key={std} className="whitespace-nowrap">
                      {idx > 0 && <span aria-hidden="true" className="mr-2 text-[#9BB0BE]">·</span>}
                      {std}
                    </span>
                  ))}
                </p>
              </div>
              <div>
                <h3 className="font-display text-[13px] font-semibold text-[#09354B] mb-1.5">
                  Primary Industries
                </h3>
                <p className="text-[13.5px] text-[#465866] leading-relaxed">
                  {service.sectors.join(' · ')}
                </p>
              </div>
            </div>
          </div>

          <div className="px-6 sm:px-8 py-4 bg-[#F8FAFB] border-t border-[#DCE4EA] flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-[13px] font-medium text-[#465866] hover:text-[#09354B] rounded-md transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E]"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onInquire(service.id)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-medium text-white bg-[#0A4D6E] hover:bg-[#09354B] rounded-md transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] focus-visible:ring-offset-2"
            >
              <span>Inquire About This Service</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
