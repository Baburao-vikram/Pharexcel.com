import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/pharexcelData';

interface HeaderProps {
  onNavigateContact: () => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Market Access', href: '#market-access' },
  { label: 'About', href: '#about' },
];

export function Header({ onNavigateContact }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileAction = () => {
    setMobileOpen(false);
    onNavigateContact();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#DCE4EA]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-[17px] font-bold tracking-[-0.02em] text-[#09354B] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] rounded-sm"
        >
          {COMPANY_INFO.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#465866]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#09354B] border-b border-transparent hover:border-[#0A4D6E] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onNavigateContact}
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-[13px] font-medium text-white bg-[#0A4D6E] hover:bg-[#09354B] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] focus-visible:ring-offset-2"
          >
            Book Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#09354B] hover:bg-[#F1F6F9] rounded-md transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E]"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="md:hidden bg-white border-t border-[#DCE4EA] px-5 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-3 text-[15px] font-medium text-[#0F1E29] border-b border-[#EDF2F5] last:border-b-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E]"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={handleMobileAction}
            className="mt-3 w-full py-3 px-4 text-[14px] font-medium text-white bg-[#0A4D6E] hover:bg-[#09354B] rounded-md transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E]"
          >
            Book Consultation
          </button>
        </nav>
      )}
    </header>
  );
}
