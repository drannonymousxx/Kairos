import React, { useState, useEffect } from 'react';
import { DOC_CATEGORIES, DocCategory } from './docsData';

interface DocsCategoryPageProps {
  categorySlug: string;
  onNavigateCategory: (categorySlug: string) => void;
  onNavigateHome: () => void;
  onNavigateDocsIndex: () => void;
  onOpenSearch: () => void;
}

export const DocsCategoryPage: React.FC<DocsCategoryPageProps> = ({
  categorySlug,
  onNavigateCategory,
  onNavigateHome,
  onNavigateDocsIndex,
  onOpenSearch,
}) => {
  const category: DocCategory =
    DOC_CATEGORIES.find((c) => c.slug === categorySlug) || DOC_CATEGORIES[0];

  const [activeSectionId, setActiveSectionId] = useState<string>(
    category.sections[0]?.id || ''
  );
  const [mobileTocOpen, setMobileTocOpen] = useState<boolean>(false);
  const [copiedBlockIndex, setCopiedBlockIndex] = useState<string | null>(null);

  // Update active section when category changes
  useEffect(() => {
    if (category.sections.length > 0) {
      setActiveSectionId(category.sections[0].id);
    }
  }, [categorySlug, category]);

  // IntersectionObserver for tracking current visible section
  useEffect(() => {
    const sectionElements = category.sections
      .map((sec) => document.getElementById(sec.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSectionId(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-100px 0px -60% 0px',
        threshold: 0.1,
      }
    );

    sectionElements.forEach((el) => observer.observe(el));

    return () => {
      sectionElements.forEach((el) => observer.unobserve(el));
    };
  }, [category]);

  const scrollToSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    setMobileTocOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth',
      });
    }
  };

  const handleCopyCode = (code: string, blockId: string) => {
    navigator.clipboard.writeText(code);
    setCopiedBlockIndex(blockId);
    setTimeout(() => setCopiedBlockIndex(null), 2000);
  };

  // Find prev/next category
  const currentCatIndex = DOC_CATEGORIES.findIndex((c) => c.slug === category.slug);
  const prevCategory = currentCatIndex > 0 ? DOC_CATEGORIES[currentCatIndex - 1] : null;
  const nextCategory =
    currentCatIndex < DOC_CATEGORIES.length - 1 ? DOC_CATEGORIES[currentCatIndex + 1] : null;

  return (
    <div className="min-h-screen bg-background text-on-surface flex flex-col font-sans">
      {/* Docs Header Bar */}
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
            <button
              onClick={onNavigateDocsIndex}
              className="font-label-caps text-xs md:text-sm text-on-surface-variant hover:text-primary transition-colors"
            >
              Docs
            </button>
            <span className="text-outline-variant font-mono hidden sm:inline">/</span>
            <span className="font-label-caps text-xs md:text-sm text-primary hidden sm:inline font-semibold">
              {category.title}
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

      {/* Mobile "On This Page" Toggle Bar */}
      <div className="lg:hidden sticky top-16 z-30 bg-surface-container-lowest border-b border-outline-variant px-margin-mobile py-2.5 flex justify-between items-center text-xs">
        <span className="text-on-surface-variant font-mono uppercase tracking-wider flex items-center gap-1.5">
          <span className="material-symbols-outlined text-sm text-primary">toc</span>
          On this page
        </span>
        <button
          onClick={() => setMobileTocOpen(!mobileTocOpen)}
          className="flex items-center gap-1 text-primary font-mono font-medium hover:underline focus:outline-none"
        >
          {category.sections.find((s) => s.id === activeSectionId)?.title || 'Contents'}
          <span className="material-symbols-outlined text-base">
            {mobileTocOpen ? 'expand_less' : 'expand_more'}
          </span>
        </button>
      </div>

      {/* Mobile Toc Dropdown Drawer */}
      {mobileTocOpen && (
        <div className="lg:hidden sticky top-[105px] z-30 bg-surface border-b border-outline-variant px-margin-mobile py-3 space-y-1 shadow-xl max-h-[60vh] overflow-y-auto">
          <div className="text-[11px] font-mono text-on-surface-variant uppercase tracking-wider mb-2">
            Sections in {category.title}
          </div>
          {category.sections.map((sec) => {
            const isActive = sec.id === activeSectionId;
            return (
              <button
                key={sec.id}
                onClick={() => scrollToSection(sec.id)}
                className={`w-full text-left py-1.5 px-3 rounded text-xs font-sans flex items-center justify-between ${
                  isActive
                    ? 'bg-surface-container-high text-primary font-semibold border-l-2 border-primary'
                    : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low'
                }`}
              >
                <span>{sec.title}</span>
                {isActive && (
                  <span className="material-symbols-outlined text-xs text-primary">chevron_right</span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Main Grid Container */}
      <div className="flex-1 max-w-max-width mx-auto w-full px-margin-mobile md:px-margin-desktop py-8 md:py-12 flex gap-8 md:gap-12">
        {/* Desktop Left Sidebar Navigation */}
        <aside className="hidden lg:block w-64 shrink-0 sticky top-24 h-[calc(100vh-8rem)] overflow-y-auto pr-4 border-r border-outline-variant/60">
          {/* Level 1: Categories */}
          <div className="mb-8">
            <div className="text-xs font-mono uppercase tracking-widest text-on-surface-variant mb-3 font-semibold">
              Documentation Category
            </div>
            <nav className="space-y-1">
              {DOC_CATEGORIES.map((cat) => {
                const isCurrentCategory = cat.slug === category.slug;
                return (
                  <button
                    key={cat.id}
                    onClick={() => onNavigateCategory(cat.slug)}
                    className={`w-full text-left px-3 py-2 rounded text-sm font-label-caps transition-all flex items-center justify-between ${
                      isCurrentCategory
                        ? 'bg-surface-container-high border-l-2 border-primary text-primary font-bold shadow-sm'
                        : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-base">
                        {cat.icon}
                      </span>
                      {cat.title}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Level 2: In-Page Table of Contents */}
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-on-surface-variant mb-3 font-semibold flex items-center justify-between">
              <span>On This Page</span>
              <span className="text-[10px] text-primary/70 font-mono">#{category.sections.length}</span>
            </div>
            <nav className="space-y-1 border-l border-outline-variant/40 pl-3">
              {category.sections.map((sec) => {
                const isActive = sec.id === activeSectionId;
                return (
                  <button
                    key={sec.id}
                    onClick={() => scrollToSection(sec.id)}
                    className={`w-full text-left py-1.5 px-2 rounded text-xs transition-colors block truncate ${
                      isActive
                        ? 'text-primary font-semibold bg-surface-container-low -ml-[13px] border-l-2 border-primary pl-3'
                        : 'text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    {sec.title}
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main Content Article Body */}
        <main className="flex-1 min-w-0 max-w-3xl">
          {/* Category Header Banner */}
          <div className="mb-10 pb-8 border-b border-outline-variant">
            <span className="inline-block px-2.5 py-1 text-xs font-mono uppercase tracking-wider text-primary border border-outline-variant bg-surface-container-low mb-3 rounded-sm">
              {category.title} Documentation
            </span>
            <h1 className="font-headline-lg text-3xl md:text-4xl text-primary font-bold mb-3 tracking-tight">
              {category.title}
            </h1>
            <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
              {category.description}
            </p>
          </div>

          {/* Sections List (In-Page Content) */}
          <div className="space-y-14">
            {category.sections.map((sec, index) => (
              <section key={sec.id} id={sec.id} className="scroll-mt-28">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-mono text-xs text-primary/70 border border-outline-variant px-1.5 py-0.5 rounded bg-surface-container-lowest">
                    0{index + 1}
                  </span>
                  <h2 className="text-xl md:text-2xl font-bold text-primary tracking-tight">
                    {sec.title}
                  </h2>
                </div>

                <p className="text-on-surface-variant text-sm md:text-base leading-relaxed mb-4 whitespace-pre-line">
                  {sec.content}
                </p>

                {/* Render Code Blocks if available */}
                {sec.codeBlocks && sec.codeBlocks.length > 0 && (
                  <div className="space-y-4 my-6">
                    {sec.codeBlocks.map((cb, cbIdx) => {
                      const blockId = `${sec.id}-${cbIdx}`;
                      const isCopied = copiedBlockIndex === blockId;
                      return (
                        <div
                          key={cbIdx}
                          className="rounded-md border border-outline-variant bg-black overflow-hidden shadow-lg"
                        >
                          {/* Code Block Titlebar */}
                          <div className="flex justify-between items-center px-4 py-2 bg-surface-container-lowest border-b border-outline-variant/60">
                            <span className="font-mono text-xs text-on-surface-variant flex items-center gap-2">
                              <span className="w-2.5 h-2.5 rounded-full bg-primary/60 inline-block" />
                              {cb.title || cb.language}
                            </span>
                            <button
                              onClick={() => handleCopyCode(cb.code, blockId)}
                              className="text-[11px] font-mono text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1 focus:outline-none"
                            >
                              <span className="material-symbols-outlined text-xs">
                                {isCopied ? 'check' : 'content_copy'}
                              </span>
                              {isCopied ? 'Copied!' : 'Copy'}
                            </button>
                          </div>
                          {/* Code Output Body */}
                          <div className="p-4 overflow-x-auto max-w-full font-mono text-xs md:text-sm text-primary leading-relaxed">
                            <pre className="whitespace-pre">
                              <code>{cb.code}</code>
                            </pre>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Previous / Next Category Footer Navigation */}
          <div className="mt-16 pt-8 border-t border-outline-variant flex flex-col sm:flex-row justify-between gap-4">
            {prevCategory ? (
              <button
                onClick={() => onNavigateCategory(prevCategory.slug)}
                className="flex items-center gap-3 p-4 border border-outline-variant bg-surface hover:border-primary transition-all text-left group rounded-sm flex-1"
              >
                <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">
                  arrow_back
                </span>
                <div>
                  <div className="text-[11px] font-mono text-on-surface-variant uppercase tracking-wider">
                    Previous Category
                  </div>
                  <div className="font-bold text-primary text-sm group-hover:underline">
                    {prevCategory.title}
                  </div>
                </div>
              </button>
            ) : <div className="flex-1" />}

            {nextCategory ? (
              <button
                onClick={() => onNavigateCategory(nextCategory.slug)}
                className="flex items-center gap-3 p-4 border border-outline-variant bg-surface hover:border-primary transition-all text-right justify-end group rounded-sm flex-1"
              >
                <div>
                  <div className="text-[11px] font-mono text-on-surface-variant uppercase tracking-wider">
                    Next Category
                  </div>
                  <div className="font-bold text-primary text-sm group-hover:underline">
                    {nextCategory.title}
                  </div>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">
                  arrow_forward
                </span>
              </button>
            ) : <div className="flex-1" />}
          </div>
        </main>
      </div>
    </div>
  );
};
