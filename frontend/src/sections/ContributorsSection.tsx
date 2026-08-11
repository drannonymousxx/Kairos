import React, { useState, useEffect } from 'react';

interface Contributor {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
  contributions: number;
}

export const ContributorsSection: React.FC = () => {
  const [contributors, setContributors] = useState<Contributor[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    const fetchContributors = async () => {
      try {
        setLoading(true);
        setError(false);
        const response = await fetch('https://api.github.com/repos/cynicalmindset/Kairos/contributors?per_page=12');
        if (!response.ok) {
          throw new Error(`GitHub API HTTP error ${response.status}`);
        }
        const data = await response.json();
        if (Array.isArray(data)) {
          setContributors(data);
        } else {
          setContributors([]);
        }
      } catch (err) {
        console.error('Error fetching Kairos contributors:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchContributors();
  }, []);

  return (
    <section className="py-16 md:py-32 px-margin-mobile md:px-margin-desktop border-b border-outline-variant bg-surface-container-lowest" id="contributors">
      <div className="max-w-max-width mx-auto w-full reveal text-center">
        <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-3 md:mb-4">
          Contributors
        </h2>
        <p className="text-on-surface-variant max-w-md mx-auto mb-10 md:mb-16 text-sm md:text-base">
          Built in the open, together.
        </p>

        {loading ? (
          <div className="flex flex-row flex-wrap justify-center items-center gap-6 sm:gap-12 md:gap-24">
            {[1, 2, 3].map((item) => (
              <div key={item} className="flex flex-col items-center gap-4 animate-pulse">
                <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-2xl bg-white/5 border border-white/10" />
                <div className="w-24 h-4 bg-white/10 rounded" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-on-surface-variant text-sm md:text-base">
            Unable to load contributors at this time.
          </div>
        ) : contributors.length === 0 ? (
          <div className="text-on-surface-variant text-sm md:text-base">
            No contributors found.
          </div>
        ) : (
          <div className="flex flex-row flex-wrap justify-center items-center gap-6 sm:gap-12 md:gap-24">
            {contributors.map((contributor) => (
              <a
                key={contributor.id}
                href={contributor.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-3 sm:gap-4 md:gap-5 cursor-pointer focus:outline-none max-w-[160px] sm:max-w-[200px]"
              >
                {/* 3D Flip Card Container */}
                <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 perspective-1000">
                  <div className="relative w-full h-full rounded-2xl transition-transform duration-700 preserve-3d group-hover:rotate-y-180 group-focus:rotate-y-180 group-active:rotate-y-180 border border-white/20 group-hover:border-primary overflow-hidden shadow-2xl">
                    
                    {/* Front Side: Contributor Avatar Card */}
                    <div className="absolute inset-0 w-full h-full rounded-2xl backface-hidden bg-surface overflow-hidden">
                      <img
                        src={contributor.avatar_url}
                        alt={contributor.login}
                        className="w-full h-full object-cover rounded-2xl filter grayscale contrast-110 group-hover:contrast-125 transition-all"
                      />
                    </div>

                    {/* Back Side: Solid Black Rounded Card with Centered White GitHub Logo */}
                    <div className="absolute inset-0 w-full h-full rounded-2xl bg-black flex items-center justify-center backface-hidden rotate-y-180 border border-white/20">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white flex items-center justify-center shadow-md">
                        <svg
                          className="w-8 h-8 sm:w-10 sm:h-10 text-black fill-current"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                          />
                        </svg>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Contributor Username & Contributions */}
                <div className="flex flex-col items-center">
                  <span className="font-label-caps text-label-caps text-primary tracking-wider text-xs sm:text-sm md:text-base font-semibold group-hover:text-primary transition-colors text-center break-words max-w-full">
                    {contributor.login}
                  </span>
                  <span className="text-[11px] sm:text-xs text-on-surface-variant font-medium mt-0.5">
                    {contributor.contributions} {contributor.contributions === 1 ? 'contribution' : 'contributions'}
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

