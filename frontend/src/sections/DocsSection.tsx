import React from 'react';

interface DocsSectionProps {
  onNavigateDocs?: (path: string) => void;
}

export const DocsSection: React.FC<DocsSectionProps> = ({ onNavigateDocs }) => {
  const docCards = [
    {
      icon: 'book',
      title: 'Getting Started',
      description: 'Installation guides and first steps for new users.',
      actionText: 'Read Guide',
      path: '/docs/getting-started',
    },
    {
      icon: 'api',
      title: 'CLI Reference',
      description: 'Comprehensive documentation for all Kairos commands.',
      actionText: 'Explore API',
      path: '/docs/cli',
    },
    {
      icon: 'architecture',
      title: 'Architecture',
      description: 'Deep dive into the peer-to-peer protocol and security model.',
      actionText: 'Learn More',
      path: '/docs/architecture',
    },
  ];

  const handleCardClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    if (onNavigateDocs) {
      onNavigateDocs(path);
    } else {
      window.history.pushState({}, '', path);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  return (
    <section className="py-32 px-margin-mobile md:px-margin-desktop border-b border-outline-variant bg-surface-container-lowest" id="docs">
      <div className="max-w-max-width mx-auto w-full reveal">
        <div className="flex justify-between items-end mb-16">
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">
            Documentation
          </h2>
          <a
            className="hidden md:flex items-center gap-2 text-primary font-label-caps text-label-caps hover:text-on-surface-variant transition-colors"
            href="/docs"
            onClick={(e) => handleCardClick(e, '/docs')}
          >
            Read Full Docs <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {docCards.map((card, index) => (
            <a
              key={index}
              href={card.path}
              onClick={(e) => handleCardClick(e, card.path)}
              className="block p-5 sm:p-6 md:p-8 border border-outline-variant bg-surface hover:border-primary hover:bg-surface-container-low transition-all group"
            >
              <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary mb-6 transition-colors block">
                {card.icon}
              </span>
              <h3 className="text-primary font-bold mb-2">{card.title}</h3>
              <p className="text-on-surface-variant text-sm mb-6">{card.description}</p>
              <span className="text-primary font-label-caps text-label-caps group-hover:underline">
                {card.actionText}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

