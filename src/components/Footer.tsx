import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

const atelierEase = [0.16, 1, 0.3, 1] as const;

const Footer: React.FC = () => {
  const letters = 'SAKIB.'.split('');

  const scrollToTop = () => {
    audioEngine.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full relative overflow-hidden bg-[#050506] pt-28 pb-28 sm:pb-24 border-t border-[#f4f0e8]/[0.08] z-10">
      {/* Subtle Golden Ambient Dome */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[780px] h-[340px] bg-[#d8b982]/[0.08] blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-5 md:px-10 relative z-10 flex flex-col items-center">
        {/* Status Plaque */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: atelierEase }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#0e0e12] border border-[#d8b982]/25 text-[11px] font-mono tracking-[0.2em] uppercase text-[#f2dab0] mb-12"
        >
          <span className="w-2 h-2 rounded-full bg-[#6de4d4] animate-pulse" />
          <span>OPEN FOR 2026 FULL-STACK &amp; APPLIED AI ROLES</span>
        </motion.div>

        {/* Monumental Kinetic Sign-off Wordmark */}
        <div className="flex items-baseline justify-center overflow-hidden mb-14 select-none">
          {letters.map((char, idx) => (
            <motion.span
              key={idx}
              initial={{ y: '100%', opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              whileHover={{ y: -12, color: '#f2dab0' }}
              viewport={{ once: true }}
              transition={{
                duration: 1.0,
                delay: idx * 0.06,
                ease: atelierEase,
              }}
              className={`inline-block font-serif text-[clamp(5.2rem,19vw,15.5rem)] leading-[0.78] tracking-[-0.045em] cursor-default ${
                char === '.'
                  ? 'italic text-[#d8b982]'
                  : 'text-transparent bg-clip-text bg-gradient-to-b from-[#f4f0e8] via-[#d8b982]/55 to-[#f4f0e8]/5'
              }`}
            >
              {char}
            </motion.span>
          ))}
        </div>

        {/* Bottom Architectural Footer Bar */}
        <div className="w-full pt-8 border-t border-[#f4f0e8]/[0.08] flex flex-col sm:flex-row items-center justify-between gap-5 text-[11px] font-mono tracking-[0.14em] uppercase text-[#9c978d]">
          <div className="flex items-center gap-3">
            <span className="text-[#f4f0e8]">ABDULLAH AL SAKIB</span>
            <span className="text-[#d8b982]">✦</span>
            <span>CHITTAGONG, BD</span>
          </div>

          <p className="text-[#615d56] text-center">
            HANDCRAFTED WITH THREE.JS GLSL · REACT 19 · © {new Date().getFullYear()}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            data-cursor="TOP ↑"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0e0e12] border border-[#f4f0e8]/10 hover:border-[#d8b982]/45 text-[#f4f0e8] hover:text-[#f2dab0] transition-all"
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
