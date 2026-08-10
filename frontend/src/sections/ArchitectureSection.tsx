import React from 'react';

export const ArchitectureSection: React.FC = () => {
  return (
    <section className="py-16 md:py-32 px-margin-mobile md:px-margin-desktop border-b border-outline-variant relative overflow-hidden bg-surface" id="architecture">
      <div className="max-w-max-width mx-auto w-full reveal">
        <div className="mb-12 md:mb-16 text-center">
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">
            System Topology
          </h2>
          <p className="text-on-surface-variant mt-4 text-sm md:text-base">Zero central points of failure.</p>
        </div>
        <div className="border border-outline-variant p-2 md:p-8 bg-surface-container-lowest glow-inner rounded-sm relative overflow-hidden">
          <div 
            className="absolute inset-0 opacity-50 z-0" 
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='2' cy='2' r='1' fill='rgba(255,255,255,0.05)'/%3E%3C/svg%3E")`
            }}
          />
          <img 
            src="/assets/topo.png" 
            alt="Kairos System Topology Diagram" 
            className="w-full h-auto relative z-10 object-contain max-w-full mx-auto block"
          />
        </div>
      </div>
    </section>
  );
};

