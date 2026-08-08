import React from 'react';

export const PhilosophySection: React.FC = () => {
  const statements = [
    { primary: 'Direct', secondary: 'Mediated' },
    { primary: 'Semantic', secondary: 'Textual' },
    { primary: 'Cryptographic', secondary: 'Authorized' },
    { primary: 'Local', secondary: 'Cloud' },
  ];

  return (
    <section className="py-32 px-margin-mobile md:px-margin-desktop border-b border-outline-variant bg-surface-container-lowest overflow-hidden">
      <div className="max-w-max-width mx-auto w-full reveal space-y-16">
        {statements.map((stmt, index) => (
          <div 
            key={index} 
            className={`flex flex-col md:flex-row items-baseline gap-4 md:gap-8 ${
              index < statements.length - 1 ? 'border-b border-outline-variant pb-8' : ''
            }`}
          >
            <span className="text-display-lg font-display-lg text-primary text-[44px] md:text-display-lg">
              {stmt.primary}
            </span>
            <span className="text-headline-lg font-headline-lg text-on-surface-variant opacity-50">
              over
            </span>
            <span className="text-headline-lg font-headline-lg text-on-surface-variant line-through">
              {stmt.secondary}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
