import React from 'react';

interface OpenSourceSectionProps {
  githubUrl?: string;
}

export const OpenSourceSection: React.FC<OpenSourceSectionProps> = ({
  githubUrl = "https://github.com/drannonymousxx/Kairos"
}) => {
  return (
    <section className="py-32 px-margin-mobile md:px-margin-desktop border-b border-outline-variant">
      <div className="max-w-max-width mx-auto w-full reveal text-center">
        <h2 className="font-display-lg text-[36px] md:text-display-lg text-primary mb-8">
          Built in the Open
        </h2>
        <p className="text-on-surface-variant max-w-2xl mx-auto mb-16">
          Kairos is entirely open source. We believe fundamental infrastructure should be transparent, auditable, and owned by the community.
        </p>
        <div className="flex justify-center gap-8 md:gap-16 mb-16">
          <div className="text-center min-w-[140px]">
            <div className="text-display-lg font-display-lg text-primary text-[44px] md:text-display-lg">
              12k+
            </div>
            <div className="font-label-caps text-label-caps text-on-surface-variant mt-2 uppercase tracking-widest">
              Stars
            </div>
          </div>
          <div className="text-center min-w-[140px]">
            <div className="text-display-lg font-display-lg text-primary text-[44px] md:text-display-lg">
              150+
            </div>
            <div className="font-label-caps text-label-caps text-on-surface-variant mt-2 uppercase tracking-widest">
              Contributors
            </div>
          </div>
        </div>
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-4 bg-primary text-background hover:bg-primary/90 transition-colors font-label-caps text-label-caps glow-inner"
        >
          View Repository
        </a>
      </div>
    </section>
  );
};
