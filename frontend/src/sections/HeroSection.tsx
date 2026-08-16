import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  githubUrl?: string;
  downloadUrl?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  githubUrl = "https://github.com/drannonymousxx/Kairos",
  downloadUrl = "#how-it-works"
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoReady, setIsVideoReady] = useState<boolean>(false);
  const videoSrc =
    "https://stream.mux.com/T6oQJQ02cQ6N01TR6iHwZkKFkbepS34dkkIc9iukgy400g.m3u8";

  // HLS.js video initialization with Safari fallback - NO POSTER IMAGE
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handlePlay = () => {
      setIsVideoReady(true);
    };

    if (Hls.isSupported()) {
      const hls = new Hls();

      hls.loadSource(videoSrc);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().then(() => {
          setIsVideoReady(true);
        }).catch((e) => {
          console.log("Auto-play prevented:", e);
        });
      });

      return () => {
        hls.destroy();
      };
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = videoSrc;

      video.addEventListener("loadedmetadata", () => {
        video.play().then(() => {
          setIsVideoReady(true);
        }).catch((e) => {
          console.log("Auto-play prevented:", e);
        });
      });
    }

    video.addEventListener('playing', handlePlay);
    return () => {
      video.removeEventListener('playing', handlePlay);
    };
  }, []);

  // Letter-by-letter animation sequence for "COMING SOON"
  // Layout preservation: Total characters = 11 ("COMING" 6 + space 1 + "SOON" 4)
  const COMING_LETTERS = "COMING".split("");
  const SOON_LETTERS = "SOON".split("");

  const [visibleCount, setVisibleCount] = useState<number>(0);
  const [phase, setPhase] = useState<'appearing' | 'holding' | 'disappearing' | 'pause'>('appearing');

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (phase === 'appearing') {
      if (visibleCount < 11) {
        timer = setTimeout(() => {
          setVisibleCount((prev) => prev + 1);
        }, 90); // 90ms step for sequential reveal
      } else {
        setPhase('holding');
      }
    } else if (phase === 'holding') {
      timer = setTimeout(() => {
        setPhase('disappearing');
      }, 2600); // Remain fully assembled for 2.6s
    } else if (phase === 'disappearing') {
      if (visibleCount > 0) {
        timer = setTimeout(() => {
          setVisibleCount((prev) => prev - 1);
        }, 60); // 60ms step for sequential hide
      } else {
        setPhase('pause');
      }
    } else if (phase === 'pause') {
      timer = setTimeout(() => {
        setPhase('appearing');
      }, 400); // 400ms pause before restarting loop
    }

    return () => clearTimeout(timer);
  }, [visibleCount, phase]);

  return (
    <section 
      id="home" 
      className="relative min-h-screen w-full overflow-hidden bg-black text-primary flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 border-b border-outline-variant"
      style={{ backgroundColor: '#000000' }}
    >
      {/* Background Video - VISIBLE MONOCHROME MOVING TEXTURE (40% opacity, 100% grayscale) */}
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        style={{
          filter: 'grayscale(100%) brightness(0.9) contrast(1.1)',
        }}
        className={`absolute inset-0 w-full h-full object-cover pointer-events-none transition-opacity duration-700 ${
          isVideoReady ? 'opacity-40' : 'opacity-0'
        }`}
      />

      {/* Balanced Dark Overlay (50% black opacity) so background animation remains clearly visible */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] pointer-events-none z-[1]" />

      {/* Subtle Neutral Graphite/Silver Radial Glows */}
      <div 
        className="absolute top-[-15%] left-[25%] w-[600px] h-[600px] rounded-full blur-[140px] mix-blend-screen pointer-events-none z-[2]"
        style={{
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.05) 0%, rgba(120, 120, 120, 0.02) 60%, transparent 80%)'
        }}
      />
      <div 
        className="absolute bottom-[-10%] right-[25%] w-[500px] h-[500px] rounded-full blur-[140px] mix-blend-screen pointer-events-none z-[2]"
        style={{
          background: 'radial-gradient(circle, rgba(200, 200, 200, 0.04) 0%, rgba(60, 60, 60, 0.01) 60%, transparent 80%)'
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto w-full flex flex-col items-center text-center mt-12 space-y-10">
        {/* Pre-Headline using native Kairos Geist display font */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-display-lg text-2xl sm:text-4xl lg:text-[42px] leading-tight text-on-surface-variant tracking-tight select-none"
        >
          Source control without the center.
        </motion.p>

        {/* Main Headline: COMING SOON in native Kairos Geist font with brushed silver metallic gradient */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="w-full flex justify-center"
        >
          <h1 
            className="font-display-lg font-bold tracking-tighter text-6xl sm:text-8xl lg:text-[136px] leading-[0.9] text-center flex flex-wrap justify-center items-center select-none max-w-full overflow-hidden"
          >
            {/* Word: COMING */}
            <span className="inline-flex">
              {COMING_LETTERS.map((char, index) => {
                const globalIndex = index;
                const isVisible = globalIndex < visibleCount;
                return (
                  <motion.span
                    key={`coming-${index}`}
                    initial={false}
                    animate={{
                      opacity: isVisible ? 1 : 0,
                      y: isVisible ? 0 : 16,
                      filter: isVisible ? "blur(0px)" : "blur(8px)",
                      scale: isVisible ? 1 : 0.88,
                    }}
                    transition={{
                      duration: 0.3,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent"
                  >
                    {char}
                  </motion.span>
                );
              })}
            </span>

            {/* Space between COMING and SOON */}
            <span className="w-[0.32em] inline-block" aria-hidden="true" />

            {/* Word: SOON */}
            <span className="inline-flex">
              {SOON_LETTERS.map((char, index) => {
                const globalIndex = index + 7;
                const isVisible = globalIndex < visibleCount;
                return (
                  <motion.span
                    key={`soon-${index}`}
                    initial={false}
                    animate={{
                      opacity: isVisible ? 1 : 0,
                      y: isVisible ? 0 : 16,
                      filter: isVisible ? "blur(0px)" : "blur(8px)",
                      scale: isVisible ? 1 : 0.88,
                    }}
                    transition={{
                      duration: 0.3,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent"
                  >
                    {char}
                  </motion.span>
                );
              })}
            </span>
          </h1>
        </motion.div>

        {/* Subheadline using native Kairos body font */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="font-body-md text-body-md text-on-surface-variant max-w-xl mx-auto text-base sm:text-lg leading-relaxed"
        >
          Kairos redefines source control with a true peer-to-peer architecture, eliminating centralized friction.
        </motion.p>

        {/* CTA Container with Native Kairos Button Styling */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center w-full max-w-md sm:max-w-none"
        >
          {/* Primary CTA: Native Kairos Primary Button */}
          <a
            href={downloadUrl}
            className="w-full sm:w-auto px-8 py-4 bg-primary text-background hover:bg-primary/90 transition-colors font-label-caps text-label-caps glow-inner flex items-center justify-center gap-2 text-center rounded-sm uppercase tracking-wider"
          >
            Download Kairos
            <ArrowRight className="w-4 h-4" />
          </a>

          {/* Secondary CTA: Native Kairos Secondary Button */}
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 border border-outline-variant text-primary hover:bg-surface-container-high transition-colors font-label-caps text-label-caps flex items-center justify-center gap-2 text-center rounded-sm uppercase tracking-wider group"
          >
            View on GitHub
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
