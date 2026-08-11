import React, { useState, useEffect } from 'react';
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

// Docs imports
import { DocsLandingPage } from './docs/DocsLandingPage';
import { DocsCategoryPage } from './docs/DocsCategoryPage';
import { DocsSearch } from './docs/DocsSearch';

type RouteState =
  | { view: 'home' }
  | { view: 'docs-landing' }
  | { view: 'docs-category'; slug: string };

export const App: React.FC = () => {
  const [routeState, setRouteState] = useState<RouteState>({ view: 'home' });
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);

  // Helper to parse path/hash into routeState
  const parseLocation = (): RouteState => {
    const path = window.location.pathname;
    const hash = window.location.hash;

    let target = path;
    if (hash && hash.startsWith('#docs')) {
      target = hash.substring(1); // convert #docs/cli to /docs/cli
    }

    if (target === '/docs' || target === '/docs/') {
      return { view: 'docs-landing' };
    }

    if (target.startsWith('/docs/')) {
      const parts = target.split('/').filter(Boolean);
      const slug = parts[1] || 'getting-started';
      return { view: 'docs-category', slug };
    }

    return { view: 'home' };
  };

  useEffect(() => {
    const updateRoute = () => {
      setRouteState(parseLocation());
    };

    updateRoute();

    window.addEventListener('popstate', updateRoute);
    window.addEventListener('hashchange', updateRoute);

    return () => {
      window.removeEventListener('popstate', updateRoute);
      window.removeEventListener('hashchange', updateRoute);
    };
  }, []);

  // IntersectionObserver reveal effect for home page
  useEffect(() => {
    if (routeState.view !== 'home') return;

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
  }, [routeState]);

  const navigateTo = (path: string) => {
    window.history.pushState({}, '', path);
    setRouteState(parseLocation());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSearchResult = (categorySlug: string, sectionId: string) => {
    navigateTo(`/docs/${categorySlug}`);
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        const topOffset = element.getBoundingClientRect().top + window.scrollY - 100;
        window.scrollTo({ top: topOffset, behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className="relative min-h-screen bg-background text-on-surface">
      <GridGuide />

      {/* Global Search Modal */}
      <DocsSearch
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectResult={handleSelectSearchResult}
      />

      {routeState.view === 'docs-landing' ? (
        <>
          <DocsLandingPage
            onNavigateCategory={(slug) => navigateTo(`/docs/${slug}`)}
            onNavigateHome={() => navigateTo('/')}
            onOpenSearch={() => setIsSearchOpen(true)}
          />
          <Footer />
        </>
      ) : routeState.view === 'docs-category' ? (
        <>
          <DocsCategoryPage
            categorySlug={routeState.slug}
            onNavigateCategory={(slug) => navigateTo(`/docs/${slug}`)}
            onNavigateHome={() => navigateTo('/')}
            onNavigateDocsIndex={() => navigateTo('/docs')}
            onOpenSearch={() => setIsSearchOpen(true)}
          />
          <Footer />
        </>
      ) : (
        <>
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
            <DocsSection onNavigateDocs={(path) => navigateTo(path)} />
            <ContributorsSection />
            <CTASection />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
};

export default App;

