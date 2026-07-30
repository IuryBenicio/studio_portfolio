import React from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AudioDiffSection } from './components/AudioDiffSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { BriefingFormSection } from './components/BriefingFormSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <main>
        <HeroSection />
        <AudioDiffSection />
        <PortfolioSection />
        <ServicesSection />
        <BriefingFormSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
