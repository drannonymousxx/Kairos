import React, { useEffect } from 'react';
import { GridGuide } from './components/GridGuide';
import { Navbar } from './components/Navbar';
import { HeroSection } from './sections/HeroSection';
import { WhyKairosSection } from './sections/WhyKairosSection';
import { PhilosophySection } from './sections/PhilosophySection';
import { FeaturesSection } from './sections/FeaturesSection';
import { HowItWorksSection } from './sections/HowItWorksSection';
import { ArchitectureSection } from './sections/ArchitectureSection';
import { RoadmapSection } from './sections/RoadmapSection';
import { OpenSourceSection } from './sections/OpenSourceSection';
import { DocsSection } from './sections/DocsSection';
import { ContributorsSection } from './sections/ContributorsSection';
import { CTASection } from './sections/CTASection';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    reveals.forEach((el) => observer.observe(el));

    return () => {
      reveals.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-on-surface">
      <GridGuide />
      <Navbar />
      <main>
        <HeroSection />
        <WhyKairosSection />
        <PhilosophySection />
        <FeaturesSection />
        <HowItWorksSection />
        <ArchitectureSection />
        <RoadmapSection />
        <OpenSourceSection />
        <DocsSection />
        <ContributorsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
