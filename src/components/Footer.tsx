import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

const cinemaEase = [0.16, 1, 0.3, 1] as const;

const Footer: React.FC = () => {
  const letters = 'SAKIB.'.split('');

  const scrollToTop = () => {
    audioEngine.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full relative overflow-hidden bg-[#07080c] pt-24 pb-16 border-t border-white/[0.07] z-10">
      {/* Dual-Tone Blue & Fiery Orange Horizon Glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/4 w-[480px] h-[260px] bg-[#1d4ed8]/18 blur-[150px] rounded-full" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 w-[480px] h-[260px] bg-[#ff5a1f]/18 blur-[150px] rounded-full" />

      <div className="max-w-[1380px] mx-auto px-5 md:px-10 relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: cinemaEase }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.04] border border-white/12 text-[11px] font-mono tracking-[0.2em] uppercase text-white/80 mb-12"
        >
          <span className="w-2 h-2 rounded-full bg-[#ff5a1f] animate-pulse" />
          <span>OPEN FOR 2026 FULL-STACK &amp; APPLIED AI ROLES</span>
        </motion.div>

        {/* Monumental Dual-Tone Wordmark */}
        <div className="flex items-baseline justify-center overflow-hidden mb-14 select-none">
          {letters.map((char, idx) => (
            <motion.span
              key={idx}
              initial={{ y: '100%', opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              whileHover={{ y: -12 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: idx * 0.05, ease: cinemaEase }}
              className={`inline-block font-display font-black text-[clamp(4.8rem,18vw,14.5rem)] leading-[0.86] tracking-[-0.05em] pb-2 cursor-default ${
                char === '.'
                  ? 'text-[#ff5a1f]'
                  : 'text-transparent bg-clip-text bg-gradient-to-b from-white via-white/80 to-white/28'
              }`}
            >
              {char}
            </motion.span>
          ))}
        </div>

        <div className="w-full pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-5 text-[11px] font-mono tracking-[0.14em] uppercase text-white/50">
          <div className="flex items-center gap-3">
            <span className="text-white">ABDULLAH AL SAKIB</span>
            <span className="text-[#ff5a1f]">✦</span>
            <span>CHITTAGONG, BD</span>
          </div>

          <p className="text-white/40 text-center">
            60FPS HTML5 SCROLLYTELLING · REACT 19 · © {new Date().getFullYear()}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] border border-white/12 hover:border-[#38bdf8]/50 text-white transition-all"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
