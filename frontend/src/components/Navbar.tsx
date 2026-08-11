import React, { useState, useEffect } from 'react';

interface NavbarProps {
  githubUrl?: string;
  downloadUrl?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  githubUrl = "https://github.com/drannonymousxx/Kairos",
  downloadUrl = "#home"
}) => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'why', 'features', 'how-it-works', 'docs'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Features', href: '#features', id: 'features' },
    { name: 'How It Works', href: '#how-it-works', id: 'how-it-works' },
    { name: 'Documentation', href: '#docs', id: 'docs' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-xl border-b border-outline-variant transition-all duration-300 ease-in-out">
      <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop h-20 max-w-max-width mx-auto">
        <div className="flex items-center gap-8">
          <a 
            href="#home" 
            className="font-display-lg text-display-lg tracking-tighter text-primary uppercase text-[24px] md:text-[32px] leading-none"
          >
            Kairos
          </a>
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.id === 'docs' ? '/docs' : link.href}
                  onClick={(e) => {
                    if (link.id === 'docs') {
                      e.preventDefault();
                      window.history.pushState({}, '', '/docs');
                      window.dispatchEvent(new PopStateEvent('popstate'));
                    }
                  }}
                  className={`font-label-caps text-label-caps transition-colors px-2 py-1 rounded ${
                    isActive
                      ? 'text-primary border-b-2 border-primary pb-1'
                      : 'text-on-surface-variant hover:text-primary hover:bg-surface-variant/10'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center justify-center gap-2 px-4 py-2 border border-outline-variant text-primary hover:bg-surface-container-high transition-colors rounded-sm font-label-caps text-label-caps"
          >
            GitHub
          </a>
          <a
            href={downloadUrl}
            className="hidden md:flex items-center justify-center gap-2 px-4 py-2 bg-primary text-background hover:bg-primary/90 transition-colors rounded-sm font-label-caps text-label-caps"
          >
            Download
            <span className="material-symbols-outlined text-[16px]">terminal</span>
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex items-center justify-center p-2 text-primary focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            <span className="material-symbols-outlined text-[24px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-outline-variant bg-surface px-margin-mobile py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.id === 'docs' ? '/docs' : link.href}
              onClick={(e) => {
                setMobileMenuOpen(false);
                if (link.id === 'docs') {
                  e.preventDefault();
                  window.history.pushState({}, '', '/docs');
                  window.dispatchEvent(new PopStateEvent('popstate'));
                }
              }}
              className="block font-label-caps text-label-caps py-2 text-on-surface-variant hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="block font-label-caps text-label-caps py-2 text-primary border-t border-outline-variant pt-3"
          >
            GitHub Repository
          </a>
        </div>
      )}
    </nav>
  );
};
