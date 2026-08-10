import React, { useState, useEffect } from 'react';

interface OpenSourceSectionProps {
  githubUrl?: string;
}

export const OpenSourceSection: React.FC<OpenSourceSectionProps> = ({
  githubUrl = "https://github.com/cynicalmindset/Kairos"
}) => {
  const [stars, setStars] = useState<string>("—");
  const [contributors, setContributors] = useState<string>("—");

  useEffect(() => {
    let isMounted = true;

    const fetchStats = async () => {
      // Fetch Stars
      try {
        const repoRes = await fetch("https://api.github.com/repos/cynicalmindset/Kairos");
        if (repoRes.ok) {
          const repoData = await repoRes.json();
          if (isMounted && typeof repoData.stargazers_count === 'number') {
            setStars(repoData.stargazers_count.toLocaleString());
          }
        }
      } catch (err) {
        if (isMounted) setStars("—");
      }

      // Fetch Contributors with pagination handling
      try {
        const contribRes = await fetch("https://api.github.com/repos/cynicalmindset/Kairos/contributors?per_page=1");
        if (contribRes.ok) {
          const linkHeader = contribRes.headers.get("Link") || contribRes.headers.get("link");
          let count: number | null = null;
          if (linkHeader) {
            const match = linkHeader.match(/page=(\d+)[^>]*>;\s*rel="last"/);
            if (match && match[1]) {
              count = parseInt(match[1], 10);
            }
          }
          if (count === null) {
            const contribData = await contribRes.json();
            if (Array.isArray(contribData)) {
              count = contribData.length;
            }
          }
          if (isMounted && count !== null && !isNaN(count)) {
            setContributors(count.toLocaleString());
          }
        }
      } catch (err) {
        if (isMounted) setContributors("—");
      }
    };

    fetchStats();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="py-16 md:py-32 px-margin-mobile md:px-margin-desktop border-b border-outline-variant">
      <div className="max-w-max-width mx-auto w-full reveal text-center">
        <h2 className="font-display-lg text-[28px] sm:text-[36px] md:text-display-lg text-primary mb-6 md:mb-8">
          Built in the Open
        </h2>
        <p className="text-on-surface-variant max-w-2xl mx-auto mb-10 md:mb-16 text-sm md:text-base">
          Kairos is entirely open source. We believe fundamental infrastructure should be transparent, auditable, and owned by the community.
        </p>
        <div className="flex justify-center gap-4 sm:gap-12 md:gap-16 mb-10 md:mb-16">
          <div className="text-center min-w-[90px] sm:min-w-[140px]">
            <div className="text-display-lg font-display-lg text-primary text-[30px] sm:text-[44px] md:text-display-lg">
              {stars}
            </div>
            <div className="font-label-caps text-label-caps text-on-surface-variant mt-2 uppercase tracking-widest text-xs sm:text-sm">
              Stars
            </div>
          </div>
          <div className="text-center min-w-[90px] sm:min-w-[140px]">
            <div className="text-display-lg font-display-lg text-primary text-[30px] sm:text-[44px] md:text-display-lg">
              {contributors}
            </div>
            <div className="font-label-caps text-label-caps text-on-surface-variant mt-2 uppercase tracking-widest text-xs sm:text-sm">
              Contributors
            </div>
          </div>
        </div>
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block w-full sm:w-auto px-8 py-4 bg-primary text-background hover:bg-primary/90 transition-colors font-label-caps text-label-caps glow-inner text-center"
        >
          View Repository
        </a>
      </div>
    </section>
  );
};

