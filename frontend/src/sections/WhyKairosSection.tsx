import React from 'react';

export const WhyKairosSection: React.FC = () => {
  return (
    <section className="py-16 md:py-32 px-margin-mobile md:px-margin-desktop border-b border-outline-variant" id="why">
      <div className="max-w-max-width mx-auto w-full reveal">
        <h2 className="font-display-lg text-[24px] sm:text-[32px] md:text-[48px] lg:text-display-lg text-primary mb-10 md:mb-16 text-center max-w-4xl mx-auto leading-tight break-words">
          Git is powerful.<br />Collaboration shouldn't be.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-24 relative">
          {/* Connector line for desktop */}
          <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-px bg-outline-variant -translate-x-1/2" />

          {/* Traditional Workflow Column */}
          <div className="flex flex-col gap-6 md:gap-8">
            <h3 className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest text-center">
              Traditional Workflow
            </h3>
            <div className="space-y-4 md:space-y-6">
              <div className="border border-outline-variant p-4 sm:p-5 md:p-6 bg-surface-container-lowest opacity-60">
                <span className="material-symbols-outlined text-on-surface-variant mb-3 md:mb-4">dns</span>
                <h4 className="text-on-surface-variant font-bold mb-2">Centralized Authority</h4>
                <p className="text-on-surface-variant text-xs sm:text-sm">Code must pass through a 3rd party server.</p>
              </div>
              <div className="border border-outline-variant p-4 sm:p-5 md:p-6 bg-surface-container-lowest opacity-60">
                <span className="material-symbols-outlined text-on-surface-variant mb-3 md:mb-4">vpn_key</span>
                <h4 className="text-on-surface-variant font-bold mb-2">Complex Credentials</h4>
                <p className="text-on-surface-variant text-xs sm:text-sm">Managing SSH keys and organization tokens.</p>
              </div>
              <div className="border border-outline-variant p-4 sm:p-5 md:p-6 bg-surface-container-lowest opacity-60">
                <span className="material-symbols-outlined text-on-surface-variant mb-3 md:mb-4">call_split</span>
                <h4 className="text-on-surface-variant font-bold mb-2">Opaque Conflicts</h4>
                <p className="text-on-surface-variant text-xs sm:text-sm">Text-based merge conflicts for structural changes.</p>
              </div>
            </div>
          </div>

          {/* Kairos Workflow Column */}
          <div className="flex flex-col gap-6 md:gap-8">
            <h3 className="font-label-caps text-label-caps text-primary uppercase tracking-widest text-center">
              Kairos Workflow
            </h3>
            <div className="space-y-4 md:space-y-6">
              <div className="border border-primary p-4 sm:p-5 md:p-6 bg-surface-container-low glow-inner relative overflow-hidden group">
                <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                <span className="material-symbols-outlined text-primary mb-3 md:mb-4 relative z-10">hub</span>
                <h4 className="text-primary font-bold mb-2 relative z-10">True Peer-to-Peer</h4>
                <p className="text-on-surface-variant text-xs sm:text-sm relative z-10">Direct node communication. Your machine is the remote.</p>
              </div>
              <div className="border border-primary p-4 sm:p-5 md:p-6 bg-surface-container-low glow-inner relative overflow-hidden group">
                <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                <span className="material-symbols-outlined text-primary mb-3 md:mb-4 relative z-10">how_to_reg</span>
                <h4 className="text-primary font-bold mb-2 relative z-10">Instant Permission</h4>
                <p className="text-on-surface-variant text-xs sm:text-sm relative z-10">Cryptographic identity. Access via public key.</p>
              </div>
              <div className="border border-primary p-4 sm:p-5 md:p-6 bg-surface-container-low glow-inner relative overflow-hidden group">
                <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                <span className="material-symbols-outlined text-primary mb-3 md:mb-4 relative z-10">visibility</span>
                <h4 className="text-primary font-bold mb-2 relative z-10">Visual Resolution</h4>
                <p className="text-on-surface-variant text-xs sm:text-sm relative z-10">Semantic understanding of code changes.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
