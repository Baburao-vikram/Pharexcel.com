import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ASSETS, COMPANY_INFO, NAV_ITEMS, type AppRoute } from '../data/pharexcelData';
import { useLanguage } from '../i18n/LanguageContext';
import { AppLink } from './AppLink';
import { LanguageSelector } from './LanguageSelector';

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const primaryLinks = NAV_ITEMS.filter((item) => item.path !== '/contact');
  const contactItem = NAV_ITEMS.find((item) => item.path === '/contact')!;

  const handleNav = (route: AppRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#DCE4EA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-3 sm:gap-6">
        <AppLink
          to="/"
          onNavigate={handleNav}
          aria-label={t.common.logoAria}
          className="inline-flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E]"
        >
          <img
            src={ASSETS.logo}
            alt={t.common.logoAlt}
            className="w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11 aspect-square object-contain rounded-full shrink-0"
          />
          <span className="font-display text-[15px] sm:text-[16px] lg:text-[17px] font-bold tracking-[-0.02em] text-[#09354B]">
            {COMPANY_INFO.name}
          </span>
        </AppLink>

        <nav
          aria-label={t.common.primaryNavAria}
          className="hidden lg:flex items-center gap-6 text-[14px] font-medium text-[#465866]"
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
                {t.nav[link.path]}
              </AppLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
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
            {t.nav[contactItem.path]}
          </AppLink>

          <LanguageSelector />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? t.common.closeMenuAria : t.common.openMenuAria}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#09354B] hover:bg-[#F1F6F9] rounded-md transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D6E]"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label={t.common.mobileNavAria}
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
                  {t.nav[link.path]}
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
                {t.nav[link.path]}
              </AppLink>
            );
          })}
        </nav>
      )}
    </header>
  );
}
