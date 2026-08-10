import React from 'react';

export const PhilosophySection: React.FC = () => {
  const statements = [
    { primary: 'Direct', secondary: 'Mediated' },
    { primary: 'Semantic', secondary: 'Textual' },
    { primary: 'Cryptographic', secondary: 'Authorized' },
    { primary: 'Local', secondary: 'Cloud' },
  ];

  return (
    <section className="py-16 md:py-32 px-margin-mobile md:px-margin-desktop border-b border-outline-variant bg-surface-container-lowest overflow-hidden">
      <div className="max-w-max-width mx-auto w-full reveal space-y-6 sm:space-y-10 md:space-y-16">
        {statements.map((stmt, index) => (
          <div 
            key={index} 
            className={`flex flex-nowrap items-baseline gap-1.5 sm:gap-4 md:gap-8 min-w-0 ${
              index < statements.length - 1 ? 'border-b border-outline-variant pb-5 sm:pb-6 md:pb-8' : ''
            }`}
          >
            <span className="font-display-lg text-primary text-[clamp(18px,5vw,64px)] md:text-display-lg leading-tight whitespace-nowrap">
              {stmt.primary}
            </span>
            <span className="font-headline-lg text-on-surface-variant opacity-50 text-[clamp(12px,3vw,32px)] md:text-headline-lg whitespace-nowrap">
              over
            </span>
            <span className="font-headline-lg text-on-surface-variant line-through text-[clamp(12px,3vw,32px)] md:text-headline-lg whitespace-nowrap">
              {stmt.secondary}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

