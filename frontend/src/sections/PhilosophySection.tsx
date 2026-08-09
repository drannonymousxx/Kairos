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
      <div className="max-w-max-width mx-auto w-full reveal space-y-10 md:space-y-16">
        {statements.map((stmt, index) => (
          <div 
            key={index} 
            className={`flex flex-wrap md:flex-nowrap items-baseline gap-2 sm:gap-4 md:gap-8 min-w-0 ${
              index < statements.length - 1 ? 'border-b border-outline-variant pb-6 md:pb-8' : ''
            }`}
          >
            <span className="text-display-lg font-display-lg text-primary text-[24px] sm:text-[38px] md:text-display-lg leading-tight break-words">
              {stmt.primary}
            </span>
            <span className="text-headline-lg font-headline-lg text-on-surface-variant opacity-50 text-[16px] sm:text-[24px] md:text-headline-lg">
              over
            </span>
            <span className="text-headline-lg font-headline-lg text-on-surface-variant line-through text-[16px] sm:text-[24px] md:text-headline-lg break-words">
              {stmt.secondary}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
