import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import type { AppRoute } from './data/pharexcelData';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { IndustriesPage } from './pages/IndustriesPage';
import { LeadershipPage } from './pages/LeadershipPage';
import { MarketAccessPage } from './pages/MarketAccessPage';
import { ServicesPage } from './pages/ServicesPage';
import { applyPageSeo } from './seo/applyPageSeo';
import { normalizeRoute } from './utils/consulting';

function AppContent() {
  const { language, t } = useLanguage();
  const [route, setRoute] = useState<AppRoute>(() =>
    normalizeRoute(window.location.pathname),
  );

  useEffect(() => {
    applyPageSeo(route, language, t.pageTitles[route]);
  }, [route, language, t]);

  useEffect(() => {
    const normalized = normalizeRoute(window.location.pathname);
    if (normalized !== window.location.pathname) {
      window.history.replaceState({}, '', normalized);
    }

    const handlePopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute) => {
    const target = normalizeRoute(nextRoute);
    if (window.location.pathname !== target) {
      window.history.pushState({}, '', target);
    }
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const renderPage = () => {
    switch (route) {
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/leadership':
        return <LeadershipPage />;
      case '/services':
        return <ServicesPage onNavigate={navigate} />;
      case '/industries':
        return <IndustriesPage onNavigate={navigate} />;
      case '/market-access':
        return <MarketAccessPage onNavigate={navigate} />;
      case '/contact':
        return <ContactPage />;
      case '/':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFB] text-[#0F1E29]">
      <Header currentRoute={route} onNavigate={navigate} />

      <main className="flex-1">{renderPage()}</main>

      <Footer onNavigate={navigate} />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
