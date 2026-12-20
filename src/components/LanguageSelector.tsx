import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { LANGUAGE_OPTIONS, type LanguageCode } from '../i18n/types';

export function LanguageSelector() {
  const { language, currentOption, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleSelect = (code: LanguageCode) => {
    setLanguage(code);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.common.languageSelectorAria}
        className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 text-[12.5px] sm:text-[13px] font-medium text-[#09354B] bg-white hover:bg-[#F8FAFB] border border-[#C6D2DB] hover:border-[#0A4D6E]/60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E]"
      >
        <Globe className="w-4 h-4 text-[#465866] shrink-0" aria-hidden="true" />
        <span className="font-mono tracking-[0.02em] leading-none">{currentOption.abbr}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#465866] shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="listbox"
          dir="ltr"
          aria-label={t.common.languageListAria}
          className={`absolute ${
            currentOption.dir === 'rtl' ? 'left-0' : 'right-0'
          } mt-2 w-[216px] max-w-[calc(100vw-24px)] bg-white border border-[#DCE4EA] rounded-xl shadow-[0_10px_30px_rgba(9,53,75,0.12)] py-1.5 z-50`}
        >
          {LANGUAGE_OPTIONS.map((option) => {
            const isSelected = option.code === language;
            return (
              <button
                key={option.code}
                type="button"
                role="option"
                aria-selected={isSelected}
                dir="ltr"
                onClick={() => handleSelect(option.code)}
                className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-4 text-[14px] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0A4D6E] ${
                  isSelected
                    ? 'bg-[#EEF3F7] text-[#09354B] font-semibold'
                    : 'text-[#1F3240] hover:bg-[#F5F8FA] font-normal'
                }`}
              >
                <span dir={option.dir} className="truncate text-left">
                  {option.nativeName}
                </span>
                <span
                  dir="ltr"
                  className={`font-mono text-[12px] tracking-[0.03em] shrink-0 ${
                    isSelected ? 'text-[#09354B] font-medium' : 'text-[#647685]'
                  }`}
                >
                  {option.abbr}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
