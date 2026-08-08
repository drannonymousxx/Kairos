import React from 'react';

interface HeroSectionProps {
  githubUrl?: string;
  downloadUrl?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  githubUrl = "https://github.com/drannonymousxx/Kairos",
  downloadUrl = "#how-it-works"
}) => {
  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-20 px-margin-mobile md:px-margin-desktop overflow-hidden border-b border-outline-variant"
    >
      <div className="max-w-max-width mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-gutter items-center z-10 py-12">
        <div className="flex flex-col gap-8 reveal active">
          <h1 className="font-display-lg text-display-lg text-primary text-[40px] md:text-[64px]">
            <span className="block">There is no upload.</span>
            <span className="block text-on-surface-variant">There is only permission.</span>
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
            Kairos redefines source control. A true peer-to-peer architecture eliminating centralized friction.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={downloadUrl}
              className="px-6 py-3 bg-primary text-background hover:bg-primary/90 transition-colors font-label-caps text-label-caps glow-inner text-center"
            >
              Download Kairos
            </a>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-outline-variant text-primary hover:bg-surface-container-high transition-colors font-label-caps text-label-caps text-center"
            >
              View on GitHub
            </a>
          </div>
        </div>

        <div className="relative reveal active h-[400px] lg:h-[600px] border border-outline-variant bg-surface-container-low p-4 flex flex-col">
          <div className="border-b border-outline-variant pb-2 mb-4 flex gap-2">
            <div className="w-2 h-2 bg-outline-variant"></div>
            <div className="w-2 h-2 bg-outline-variant"></div>
            <div className="w-2 h-2 bg-outline-variant"></div>
          </div>
          <div className="flex-grow relative overflow-hidden">
            <img 
              src="/assets/hero-anime.png" 
              alt="Kairos Monochrome Anime Artwork" 
              className="absolute inset-0 w-full h-full object-cover filter grayscale contrast-125 opacity-80 mix-blend-screen"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
