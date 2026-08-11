import React from 'react';
import { DOC_CATEGORIES } from './docsData';

interface DocsLandingPageProps {
  onNavigateCategory: (categorySlug: string) => void;
  onNavigateHome: () => void;
  onOpenSearch: () => void;
}

export const DocsLandingPage: React.FC<DocsLandingPageProps> = ({
  onNavigateCategory,
  onNavigateHome,
  onOpenSearch,
}) => {
  return (
    <div className="min-h-screen bg-background text-on-surface flex flex-col font-sans">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full bg-background/90 backdrop-blur-xl border-b border-outline-variant">
        <div className="flex items-center justify-between px-margin-mobile md:px-margin-desktop h-16 max-w-max-width mx-auto">
          <div className="flex items-center gap-4">
            <button
              onClick={onNavigateHome}
              className="font-display-lg text-[20px] md:text-[24px] text-primary uppercase hover:opacity-80 transition-opacity"
            >
              Kairos
            </button>
            <span className="text-outline-variant font-mono">/</span>
            <span className="font-label-caps text-xs md:text-sm text-primary font-semibold">
              Documentation
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenSearch}
              className="flex items-center gap-2 px-3 py-1.5 border border-outline-variant bg-surface hover:border-primary text-on-surface-variant hover:text-primary transition-all rounded-sm text-xs md:text-sm font-mono"
            >
              <span className="material-symbols-outlined text-sm">search</span>
              <span className="hidden sm:inline">Search docs</span>
              <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] bg-surface-container-high border border-outline-variant rounded">
                ⌘K
              </kbd>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-max-width mx-auto w-full px-margin-mobile md:px-margin-desktop py-12 md:py-20">
        {/* Hero Banner */}
        <div className="max-w-3xl mb-16 text-center md:text-left">
          <span className="inline-block px-3 py-1 text-xs font-mono uppercase tracking-wider text-primary border border-outline-variant bg-surface-container-low mb-4 rounded-sm">
            Official Knowledge Base
          </span>
          <h1 className="font-headline-lg text-4xl md:text-5xl text-primary font-bold mb-4 tracking-tight">
            Kairos Documentation
          </h1>
          <p className="text-on-surface-variant text-base md:text-xl leading-relaxed">
            There is no upload. There is only permission. Discover how to setup your peer node, configure Ed25519 identity keys, run CLI commands, and build with real-time Socket.IO peer rooms.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-20">
          {DOC_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onNavigateCategory(cat.slug)}
              className="block text-left p-6 md:p-8 border border-outline-variant bg-surface hover:border-primary hover:bg-surface-container-low transition-all group rounded-md shadow-sm relative overflow-hidden flex flex-col justify-between h-full"
            >
              <div>
                <div className="w-12 h-12 rounded-lg bg-surface-container-high border border-outline-variant flex items-center justify-center mb-6 group-hover:border-primary transition-colors">
                  <span className="material-symbols-outlined text-primary text-2xl">
                    {cat.icon}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-primary mb-2 group-hover:underline flex items-center gap-2">
                  {cat.title}
                </h2>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
                  {cat.description}
                </p>
              </div>

              {/* Section count and link indicator */}
              <div className="pt-4 border-t border-outline-variant/60 flex items-center justify-between text-xs font-mono text-primary">
                <span>{cat.sections.length} Guides & References</span>
                <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Quick Reference Box */}
        <div className="p-6 md:p-8 border border-outline-variant bg-black rounded-lg shadow-xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-6 border-b border-outline-variant/60">
            <div>
              <h3 className="text-lg font-bold text-primary flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">terminal</span>
                Quick Command Reference
              </h3>
              <p className="text-on-surface-variant text-xs md:text-sm">
                Essential CLI commands to manage your local Kairos node.
              </p>
            </div>
            <button
              onClick={() => onNavigateCategory('cli')}
              className="font-label-caps text-xs text-primary hover:underline flex items-center gap-1"
            >
              Full CLI Docs <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
            <div className="p-3 border border-outline-variant/40 rounded bg-surface-container-lowest">
              <span className="text-on-surface-variant block text-[11px] mb-1">Launch Shell</span>
              <code className="text-primary font-bold">$ npm run kairos</code>
            </div>
            <div className="p-3 border border-outline-variant/40 rounded bg-surface-container-lowest">
              <span className="text-on-surface-variant block text-[11px] mb-1">Register Identity</span>
              <code className="text-primary font-bold">$ npm run register</code>
            </div>
            <div className="p-3 border border-outline-variant/40 rounded bg-surface-container-lowest">
              <span className="text-on-surface-variant block text-[11px] mb-1">Logout Node</span>
              <code className="text-primary font-bold">$ npm run logout</code>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
