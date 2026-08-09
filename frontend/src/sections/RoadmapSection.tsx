import React from 'react';

export const RoadmapSection: React.FC = () => {
  return (
    <section className="py-32 px-margin-mobile md:px-margin-desktop border-b border-outline-variant bg-surface-container-lowest">
      <div className="max-w-max-width mx-auto w-full reveal">
        <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-16">
          Roadmap
        </h2>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4 sm:gap-6 p-4 sm:p-6 border border-primary bg-surface-container-low group min-w-0">
            <span className="material-symbols-outlined text-primary flex-shrink-0">check_circle</span>
            <div className="min-w-0">
              <h3 className="text-primary font-bold text-sm sm:text-base break-words">Phase 1: Cryptographic Authentication</h3>
              <p className="text-on-surface-variant text-xs sm:text-sm">Core identity protocol and key exchange.</p>
            </div>
          </div>
          <div className="flex items-center gap-4 sm:gap-6 p-4 sm:p-6 border border-outline-variant bg-surface opacity-70 hover:opacity-100 transition-opacity min-w-0">
            <span className="material-symbols-outlined text-outline-variant flex-shrink-0">radio_button_unchecked</span>
            <div className="min-w-0">
              <h3 className="text-on-surface-variant font-bold text-sm sm:text-base break-words">Phase 2: Semantic Diff Engine</h3>
              <p className="text-on-surface-variant text-xs sm:text-sm">Visual conflict resolution for structural changes.</p>
            </div>
          </div>
          <div className="flex items-center gap-4 sm:gap-6 p-4 sm:p-6 border border-outline-variant bg-surface opacity-50 hover:opacity-100 transition-opacity min-w-0">
            <span className="material-symbols-outlined text-outline-variant flex-shrink-0">radio_button_unchecked</span>
            <div className="min-w-0">
              <h3 className="text-on-surface-variant font-bold text-sm sm:text-base break-words">Phase 3: Sub-repository Permissions</h3>
              <p className="text-on-surface-variant text-xs sm:text-sm">Granular access control down to the file level.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
