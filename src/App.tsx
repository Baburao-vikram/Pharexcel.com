import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IndustriesSection } from './components/IndustriesSection';
import { MarketAccessSection } from './components/MarketAccessSection';
import { ServiceDetailDialog } from './components/ServiceDetailDialog';
import { ServicesSection } from './components/ServicesSection';
import type { ServiceCategory, ServiceOffering } from './data/pharexcelData';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [selectedService, setSelectedService] = useState<ServiceOffering | null>(null);
  const [prefilledServiceId, setPrefilledServiceId] = useState<string>('');

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleNavigateContact = useCallback(() => {
    scrollToSection('contact');
  }, [scrollToSection]);

  const handleExploreCategory = useCallback(
    (category: ServiceCategory) => {
      setActiveCategory(category);
      scrollToSection('services');
    },
    [scrollToSection],
  );

  const handleInquireFromDialog = useCallback(
    (serviceId: string) => {
      setPrefilledServiceId(serviceId);
      setSelectedService(null);
      window.setTimeout(() => {
        scrollToSection('contact');
        const nameInput = document.getElementById('inquiry-full-name');
        if (nameInput instanceof HTMLInputElement) {
          nameInput.focus({ preventScroll: true });
        }
      }, 60);
    },
    [scrollToSection],
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFB] text-[#0F1E29]">
      <Header onNavigateContact={handleNavigateContact} />

      <main className="flex-1">
        <HeroSection onBookConsultation={handleNavigateContact} />

        <ServicesSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectService={setSelectedService}
        />

        <IndustriesSection onExploreCategory={handleExploreCategory} />

        <MarketAccessSection />

        <AboutSection />

        <ContactSection prefilledServiceId={prefilledServiceId} />
      </main>

      <Footer />

      <ServiceDetailDialog
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onInquire={handleInquireFromDialog}
      />
    </div>
  );
}
