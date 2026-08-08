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
    <section className="py-40 px-margin-mobile md:px-margin-desktop border-b border-outline-variant relative overflow-hidden">
      <div className="max-w-max-width mx-auto w-full reveal text-center relative z-10">
        <h2 className="font-display-lg text-[36px] md:text-[48px] lg:text-display-lg text-primary mb-12 max-w-3xl mx-auto leading-tight">
          Build together.<br />
          <span className="text-on-surface-variant">Not against your tools.</span>
        </h2>
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <a
            href={downloadUrl}
            className="px-8 py-4 bg-primary text-background hover:bg-primary/90 transition-colors font-label-caps text-label-caps glow-inner flex items-center justify-center gap-2"
          >
            Download Kairos <span className="material-symbols-outlined text-[16px]">download</span>
          </a>
          <a
            href={docsUrl}
            className="px-8 py-4 border border-outline-variant text-primary hover:bg-surface-container-high transition-colors font-label-caps text-label-caps flex items-center justify-center text-center"
          >
            Read Documentation
          </a>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="px-8 py-4 border border-outline-variant text-primary hover:bg-surface-container-high transition-colors font-label-caps text-label-caps flex items-center justify-center gap-2 cursor-pointer"
          >
            Join Discord <span className="material-symbols-outlined text-[16px]">forum</span>
          </a>
        </div>
      </div>
    </section>
  );
};
