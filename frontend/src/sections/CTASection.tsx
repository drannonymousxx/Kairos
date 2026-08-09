import React from 'react';

interface CTASectionProps {
  downloadUrl?: string;
  docsUrl?: string;
}

export const CTASection: React.FC<CTASectionProps> = ({
  downloadUrl = "#home",
  docsUrl = "#docs"
}) => {
  return (
    <section className="py-20 md:py-40 px-margin-mobile md:px-margin-desktop border-b border-outline-variant relative overflow-hidden">
      <div className="max-w-max-width mx-auto w-full reveal text-center relative z-10">
        <h2 className="font-display-lg text-[24px] sm:text-[34px] md:text-[48px] lg:text-display-lg text-primary mb-8 md:mb-12 max-w-3xl mx-auto leading-tight break-words">
          Build together.<br />
          <span className="text-on-surface-variant">Not against your tools.</span>
        </h2>
        <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
          <a
            href={downloadUrl}
            className="w-full sm:w-auto px-6 sm:px-8 py-4 bg-primary text-background hover:bg-primary/90 transition-colors font-label-caps text-label-caps glow-inner flex items-center justify-center gap-2 text-center"
          >
            Download Kairos <span className="material-symbols-outlined text-[16px]">download</span>
          </a>
          <a
            href={docsUrl}
            className="w-full sm:w-auto px-6 sm:px-8 py-4 border border-outline-variant text-primary hover:bg-surface-container-high transition-colors font-label-caps text-label-caps flex items-center justify-center text-center"
          >
            Read Documentation
          </a>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="w-full sm:w-auto px-6 sm:px-8 py-4 border border-outline-variant text-primary hover:bg-surface-container-high transition-colors font-label-caps text-label-caps flex items-center justify-center gap-2 cursor-pointer text-center"
          >
            Join Discord <span className="material-symbols-outlined text-[16px]">forum</span>
          </a>
        </div>
      </div>
    </section>
  );
};
