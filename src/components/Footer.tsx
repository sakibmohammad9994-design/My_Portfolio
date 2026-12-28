import React from 'react';
import { ArrowUp } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';
import { scrollToTop } from '../utils/scroll';

const Footer: React.FC = () => {
  const letters = 'SAKIB.'.split('');

  const handleTop = () => {
    audioEngine.playClick();
    scrollToTop();
  };

  return (
    <footer
      className="w-full relative overflow-hidden pt-24 pb-16 border-t border-white/[0.07] z-10"
      style={{
        background:
          'radial-gradient(540px circle at 25% 100%, rgba(29, 78, 216, 0.16), transparent 65%), radial-gradient(540px circle at 75% 100%, rgba(255, 90, 31, 0.16), transparent 65%), #07080c',
      }}
    >
      <div className="max-w-[1380px] mx-auto px-5 md:px-10 relative z-10 flex flex-col items-center">
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.05] border border-white/12 text-[11px] font-mono tracking-[0.2em] uppercase text-white/85 mb-12">
          <span className="w-2 h-2 rounded-full bg-[#ff5a1f] animate-pulse" />
          <span>OPEN FOR 2026 FULL-STACK &amp; APPLIED AI ROLES</span>
        </div>

        {/* Monumental Dual-Tone Wordmark */}
        <div className="flex items-baseline justify-center mb-14 select-none">
          {letters.map((char, idx) => (
            <span
              key={idx}
              className={`inline-block font-display font-black text-[clamp(4.6rem,18vw,14rem)] leading-[0.88] tracking-[-0.045em] pb-2 transition-transform duration-300 hover:-translate-y-2 ${
                char === '.'
                  ? 'text-[#ff5a1f]'
                  : 'text-transparent bg-clip-text bg-gradient-to-b from-white via-white/85 to-white/35'
              }`}
            >
              {char}
            </span>
          ))}
        </div>

        <div className="w-full pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-5 text-[11px] font-mono tracking-[0.14em] uppercase text-white/55">
          <div className="flex items-center gap-3">
            <span className="text-white">ABDULLAH AL SAKIB</span>
            <span className="text-[#ff5a1f]">✦</span>
            <span>CHITTAGONG, BD</span>
          </div>

          <p className="text-white/45 text-center">
            HIGH-FPS SCROLLYTELLING · REACT 19 · © {new Date().getFullYear()}
          </p>

          <button
            type="button"
            onClick={handleTop}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.06] border border-white/14 hover:border-[#38bdf8]/55 text-white transition-colors active:scale-95"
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
