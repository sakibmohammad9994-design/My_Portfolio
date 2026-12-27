import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CinematicPreloaderProps {
  onComplete: () => void;
}

const CinematicPreloader: React.FC<CinematicPreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(false);
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 1150;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Expo-out feel for crisp luxury count-up
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          setTimeout(onComplete, 650);
        }, 160);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="atelier-preloader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
          onClick={() => {
            setVisible(false);
            onComplete();
          }}
          className="fixed inset-0 z-[10000] bg-[#050506] flex flex-col justify-between p-6 md:p-12 select-none cursor-pointer overflow-hidden"
        >
          {/* Subtle Architectural Hairline Grid */}
          <div className="absolute inset-0 pointer-events-none opacity-25">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#d8b982]/40 to-transparent" />
            <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d8b982]/30 to-transparent" />
          </div>

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between text-[11px] font-mono tracking-[0.22em] uppercase text-[#9c978d]">
            <span>ATELIER // ABDULLAH AL SAKIB</span>
            <span className="text-[#d8b982]">EDITION IV · 2026</span>
          </div>

          {/* Center Monumental Count */}
          <div className="relative z-10 flex flex-col items-center justify-center my-auto text-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-mono text-[10px] tracking-[0.35em] uppercase text-[#d8b982]/80 mb-3"
            >
              INITIALIZING DIGITAL MONOLITH
            </motion.p>
            <div className="font-serif text-[clamp(5.5rem,18vw,13rem)] leading-[0.82] tracking-[-0.04em] text-[#f4f0e8] tabular-nums">
              {String(progress).padStart(2, '0')}
              <span className="text-[#d8b982] italic text-[0.35em] align-top ml-1">%</span>
            </div>
          </div>

          {/* Bottom Progress Bar & Coordinates */}
          <div className="relative z-10 w-full">
            <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.2em] uppercase text-[#615d56] mb-3">
              <span>22.3569° N, 91.7832° E · CHITTAGONG</span>
              <span>WEBGL SHADER &amp; EDITORIAL ARCHIVE</span>
            </div>
            <div className="w-full h-[1px] bg-[#f4f0e8]/10 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#d8b982] via-[#f4f0e8] to-[#6de4d4]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CinematicPreloader;
