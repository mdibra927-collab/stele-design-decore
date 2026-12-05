import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IntroductionSection } from './components/IntroductionSection';
import { FeaturedPropertiesSection } from './components/FeaturedPropertiesSection';
import { ExclusiveCollectionSection } from './components/ExclusiveCollectionSection';
import { BrandPhilosophySection } from './components/BrandPhilosophySection';
import { CinematicSection } from './components/CinematicSection';
import { AboutViolaSection } from './components/AboutViolaSection';
import { PrivateEnquirySection } from './components/PrivateEnquirySection';
import { Footer } from './components/Footer';
import { PropertyDossierModal } from './components/PropertyDossierModal';
import {
  DemoResidence,
  ExclusiveCollectionItem,
  ListingIntent,
} from './data/violaData';

export default function App() {
  const [activeIntent, setActiveIntent] = useState<ListingIntent>('all');
  const [selectedResidence, setSelectedResidence] = useState<DemoResidence | null>(null);
  const [enquiryPrefill, setEnquiryPrefill] = useState<string | null>(null);

  const scrollToSection = useCallback(
    (sectionId: string, filterIntent?: ListingIntent) => {
      if (filterIntent) {
        setActiveIntent(filterIntent);
      }
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [],
  );

  const handleExploreCollection = useCallback(
    (item: ExclusiveCollectionItem) => {
      setActiveIntent(item.filterKey);
      const element = document.getElementById('properties');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [],
  );

  const handleRequestBriefing = useCallback((residence: DemoResidence) => {
    setSelectedResidence(null);
    setEnquiryPrefill(`${residence.name} (${residence.demoTag})`);
    const element = document.getElementById('enquiry');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleClearPrefill = useCallback(() => {
    setEnquiryPrefill(null);
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#171714] selection:bg-[#B69A67] selection:text-[#171714]">
      <Navbar
        onNavigateSection={scrollToSection}
        onPrivateEnquiry={() => scrollToSection('enquiry')}
      />

      <main>
        <HeroSection
          onExploreProperties={() => scrollToSection('properties', 'all')}
          onDiscoverViola={() => scrollToSection('introduction')}
        />

        <IntroductionSection />

        <FeaturedPropertiesSection
          activeIntent={activeIntent}
          onChangeIntent={setActiveIntent}
          onSelectResidence={setSelectedResidence}
        />

        <ExclusiveCollectionSection onExploreCollection={handleExploreCollection} />

        <BrandPhilosophySection />

        <CinematicSection />

        <AboutViolaSection onEnquire={() => scrollToSection('enquiry')} />

        <PrivateEnquirySection
          prefillSubject={enquiryPrefill}
          onClearPrefill={handleClearPrefill}
        />
      </main>

      <Footer onNavigateSection={scrollToSection} />

      <PropertyDossierModal
        residence={selectedResidence}
        onClose={() => setSelectedResidence(null)}
        onRequestBriefing={handleRequestBriefing}
      />
    </div>
  );
}
