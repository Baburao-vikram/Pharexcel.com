import { LeadershipAdvisorySection } from '../components/LeadershipAdvisorySection';
import { COMPANY_INFO } from '../data/pharexcelData';
import { useLanguage } from '../i18n/LanguageContext';

export function LeadershipPage() {
  const { t } = useLanguage();

  return (
    <>
      <section className="bg-white border-b border-[#DCE4EA] py-14 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <p className="text-[13px] font-medium text-[#0E668A] mb-3">
            {COMPANY_INFO.name}
          </p>
          <h1 className="balance-text font-display text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#09354B]">
            {t.leadership.title}
          </h1>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F8FAFB]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <LeadershipAdvisorySection asStandalonePage />
        </div>
      </section>
    </>
  );
}
