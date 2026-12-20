import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ASSETS, COMPANY_INFO, NAV_ITEMS, type AppRoute } from '../data/pharexcelData';
import { AppLink } from './AppLink';

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const primaryLinks = NAV_ITEMS.filter((item) => item.path !== '/contact');
  const contactItem = NAV_ITEMS.find((item) => item.path === '/contact')!;

  const handleNav = (route: AppRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#DCE4EA]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-6">
        <AppLink
          to="/"
          onNavigate={handleNav}
          aria-label="Pharexcel Consulting — Go to homepage"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E]"
        >
          <img
            src={ASSETS.logo}
            alt="Pharexcel Consulting Private Limited logo"
            className="w-10 h-10 lg:w-11 lg:h-11 aspect-square object-contain rounded-full shrink-0"
          />
          <span className="font-display text-[16px] lg:text-[17px] font-bold tracking-[-0.02em] text-[#09354B]">
            {COMPANY_INFO.name}
          </span>
        </AppLink>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#465866]"
        >
          {primaryLinks.map((link) => {
            const isActive =
              currentRoute === link.path ||
              (link.path === '/about' && currentRoute === '/leadership');
            return (
              <AppLink
                key={link.path}
                to={link.path}
                onNavigate={handleNav}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] rounded-sm ${
                  isActive
                    ? 'text-[#09354B] font-semibold border-[#0A4D6E]'
                    : 'text-[#465866] border-transparent hover:text-[#09354B] hover:border-[#0A4D6E]/40'
                }`}
              >
                {link.label}
              </AppLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <AppLink
            to={contactItem.path}
            onNavigate={handleNav}
            aria-current={currentRoute === contactItem.path ? 'page' : undefined}
            className={`hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] focus-visible:ring-offset-2 ${
              currentRoute === contactItem.path
                ? 'bg-[#072230] text-white ring-2 ring-[#0A4D6E]/30'
                : 'bg-[#0A4D6E] text-white hover:bg-[#09354B]'
            }`}
          >
            {contactItem.label}
          </AppLink>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#09354B] hover:bg-[#F1F6F9] rounded-md transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E]"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="lg:hidden bg-white border-t border-[#DCE4EA] px-5 py-4 flex flex-col gap-1 shadow-sm"
        >
          {NAV_ITEMS.map((link) => {
            const isActive =
              currentRoute === link.path ||
              (link.path === '/about' && currentRoute === '/leadership');
            const isContact = link.path === '/contact';
            if (isContact) {
              return (
                <AppLink
                  key={link.path}
                  to={link.path}
                  onNavigate={handleNav}
                  aria-current={isActive ? 'page' : undefined}
                  className={`mt-3 w-full py-3 px-4 text-center text-[14px] font-medium rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] ${
                    isActive
                      ? 'bg-[#072230] text-white'
                      : 'bg-[#0A4D6E] text-white hover:bg-[#09354B]'
                  }`}
                >
                  {link.label}
                </AppLink>
              );
            }
            return (
              <AppLink
                key={link.path}
                to={link.path}
                onNavigate={handleNav}
                aria-current={isActive ? 'page' : undefined}
                className={`py-3 px-2 text-[15px] border-b border-[#EDF2F5] transition-colors rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E] ${
                  isActive
                    ? 'font-semibold text-[#0A4D6E] bg-[#F1F6F9]'
                    : 'font-medium text-[#0F1E29] hover:text-[#0A4D6E]'
                }`}
              >
                {link.label}
              </AppLink>
            );
          })}
        </nav>
      )}
    </header>
  );
}
