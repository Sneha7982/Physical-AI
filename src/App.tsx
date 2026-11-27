import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { HeroSection } from './components/HeroSection';
import { BeyondDigitalSection } from './components/BeyondDigitalSection';
import { MachineVisionSection } from './components/MachineVisionSection';
import { CaseStudyDemoSection } from './components/CaseStudyDemoSection';
import { EvolutionSection } from './components/EvolutionSection';
import { VisionRoboticsSection } from './components/VisionRoboticsSection';
import { IndustrialPossibilitiesSection } from './components/IndustrialPossibilitiesSection';
import { FutureEcosystemSection } from './components/FutureEcosystemSection';
import { ClosingCtaSection } from './components/ClosingCtaSection';
import { VeractFooter } from './components/VeractFooter';
import { ContactModal } from './components/ContactModal';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [contactInterest, setContactInterest] = useState<string | undefined>(undefined);

  // Align URL cleanly to /physical-ai when opened at root while supporting direct /physical-ai hits
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.pathname === '/') {
      window.history.replaceState(null, '', '/physical-ai');
    }
  }, []);

  const handleOpenContact = (interest?: string) => {
    setContactInterest(interest);
    setContactOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080808] text-white">
        <ScrollProgressBar />
        <Navbar onOpenContact={() => handleOpenContact('General Physical AI Consultation')} />

        <main>
          <HeroSection onOpenContact={() => handleOpenContact('General Physical AI Consultation')} />
          <BeyondDigitalSection />
          <MachineVisionSection />
          <CaseStudyDemoSection />
          <EvolutionSection />
          <VisionRoboticsSection />
          <IndustrialPossibilitiesSection />
          <FutureEcosystemSection />
          <ClosingCtaSection onOpenContact={handleOpenContact} />
        </main>

        <VeractFooter />

        <ContactModal
          open={contactOpen}
          initialInterest={contactInterest}
          onClose={() => setContactOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
