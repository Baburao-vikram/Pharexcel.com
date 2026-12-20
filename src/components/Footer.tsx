import { ASSETS, COMPANY_INFO, NAV_ITEMS, type AppRoute } from '../data/pharexcelData';
import { useLanguage } from '../i18n/LanguageContext';
import { formatTelHref } from '../utils/consulting';
import { AppLink } from './AppLink';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#072230] text-[#CBD8E0] border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-white/12">
          <div className="md:col-span-5">
            <AppLink
              to="/"
              onNavigate={onNavigate}
              aria-label={t.common.logoAria}
              className="inline-flex items-center gap-3 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <img
                src={ASSETS.logo}
                alt={t.common.logoAlt}
                className="w-12 h-12 aspect-square object-contain rounded-full bg-white p-0.5 shrink-0"
              />
              <span className="font-display text-[19px] font-bold tracking-[-0.02em] text-white">
                {COMPANY_INFO.name}
              </span>
            </AppLink>
            <p className="mt-4 text-[14px] leading-[1.65] text-[#A6BDCB] max-w-sm">
              {t.footer.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-display text-[13px] font-semibold text-white mb-3.5">
              {t.footer.pagesHeading}
            </p>
            <ul className="space-y-2 text-[14px]">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <AppLink
                    to={item.path}
                    onNavigate={onNavigate}
                    className="hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
                  >
                    {t.nav[item.path]}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-display text-[13px] font-semibold text-white mb-3.5">
              {t.footer.contactHeading}
            </p>
            <ul className="space-y-2 text-[14px]">
              <li>
                <a
                  href={formatTelHref(COMPANY_INFO.phone)}
                  dir="ltr"
                  className="inline-block hover:text-white transition-colors tab-nums"
                >
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.primaryEmail}`}
                  dir="ltr"
                  className="inline-block hover:text-white transition-colors break-all"
                >
                  {COMPANY_INFO.primaryEmail}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.secondaryEmail}`}
                  dir="ltr"
                  className="inline-block hover:text-white transition-colors break-all"
                >
                  {COMPANY_INFO.secondaryEmail}
                </a>
              </li>
              <li className="text-[#A6BDCB] pt-1">{t.common.location}</li>
              <li className="pt-2.5 flex items-center gap-5 text-[13px]">
                <a
                  href={COMPANY_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/85 hover:text-white underline underline-offset-4"
                >
                  LinkedIn
                </a>
                <a
                  href={COMPANY_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/85 hover:text-white underline underline-offset-4"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12.5px] text-[#8DA7B8]">
          <p>
            © {COMPANY_INFO.foundedYear}–2026 {COMPANY_INFO.legalName}. {t.footer.allRightsReserved}
          </p>
          <p dir="ltr">{COMPANY_INFO.website}</p>
        </div>
      </div>
    </footer>
  );
}
