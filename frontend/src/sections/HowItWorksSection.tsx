import React from 'react';

export const HowItWorksSection: React.FC = () => {
  return (
    <section className="py-16 md:py-32 px-margin-mobile md:px-margin-desktop border-b border-outline-variant bg-surface-container-lowest" id="how-it-works">
      <div className="max-w-max-width mx-auto w-full reveal">
        <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-12 md:mb-24 text-center">
          The Pipeline
        </h2>
        <div className="relative pl-6 sm:pl-8 md:pl-0">
          <div className="absolute left-6 sm:left-8 md:left-1/2 top-0 bottom-0 w-px bg-outline-variant -translate-x-1/2" />
          <div className="space-y-12 md:space-y-24">
            {/* Step 1 */}
            <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between w-full group">
              <div className="md:w-5/12 text-left md:text-right pr-4 sm:pr-8 md:pr-12 line-flow">
                <h3 className="font-label-caps text-label-caps text-primary mb-2">01. Initialization</h3>
                <p className="text-on-surface-variant text-xs sm:text-sm">
                  Download the binary and run <code className="bg-surface-variant/30 px-1 py-0.5 rounded text-primary">kairos init</code>. Generate your unique cryptographic identity instantly.
                </p>
              </div>
              <div className="absolute left-6 sm:left-8 md:left-1/2 top-1 w-3 h-3 bg-surface border-2 border-primary rounded-full -translate-x-1/2 z-10 group-hover:bg-primary transition-colors" />
              <div className="md:w-5/12 pl-4 sm:pl-8 md:pl-12 mt-4 md:mt-0 w-full max-w-full">
                <div className="bg-surface border border-outline-variant p-3 sm:p-4 font-code-sm text-xs sm:text-sm text-on-surface-variant overflow-x-auto max-w-full">
                  <span className="text-outline-variant">$</span> kairos init<br />
                  <span className="text-primary">Identity generated:</span> 0x8f...4a2b
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative flex flex-col md:flex-row-reverse items-start md:items-center justify-between w-full group">
              <div className="md:w-5/12 text-left pl-4 sm:pl-8 md:pl-12 line-flow">
                <h3 className="font-label-caps text-label-caps text-primary mb-2">02. Permission</h3>
                <p className="text-on-surface-variant text-xs sm:text-sm">
                  Share your public key with peers. They grant access, and you're instantly connected to the swarm.
                </p>
              </div>
              <div className="absolute left-6 sm:left-8 md:left-1/2 top-1 w-3 h-3 bg-surface border-2 border-primary rounded-full -translate-x-1/2 z-10 group-hover:bg-primary transition-colors" />
              <div className="md:w-5/12 pr-4 sm:pr-8 md:pr-12 pl-4 sm:pl-8 md:pl-0 mt-4 md:mt-0 w-full max-w-full">
                <div className="bg-surface border border-outline-variant p-3 sm:p-4 font-code-sm text-xs sm:text-sm text-on-surface-variant text-left md:text-right overflow-x-auto max-w-full">
                  <span className="text-outline-variant">$</span> kairos grant 0x8f...4a2b<br />
                  <span className="text-primary">Access granted.</span>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between w-full group">
              <div className="md:w-5/12 text-left md:text-right pr-4 sm:pr-8 md:pr-12 line-flow">
                <h3 className="font-label-caps text-label-caps text-primary mb-2">03. Collaboration</h3>
                <p className="text-on-surface-variant text-xs sm:text-sm">
                  Changes sync automatically across trusted nodes. Resolve conflicts locally before finalizing state.
                </p>
              </div>
              <div className="absolute left-6 sm:left-8 md:left-1/2 top-1 w-3 h-3 bg-surface border-2 border-primary rounded-full -translate-x-1/2 z-10 group-hover:bg-primary transition-colors" />
              <div className="md:w-5/12 pl-4 sm:pl-8 md:pl-12 mt-4 md:mt-0 w-full max-w-full">
                <div className="bg-surface border border-outline-variant p-3 sm:p-4 font-code-sm text-xs sm:text-sm text-on-surface-variant overflow-x-auto max-w-full">
                  <span className="text-outline-variant">$</span> kairos sync<br />
                  <span className="text-primary">State synchronized with 4 peers.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
