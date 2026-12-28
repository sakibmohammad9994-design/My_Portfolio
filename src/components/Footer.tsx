import React from 'react';
import { ArrowUp } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';
import { scrollToTop } from '../utils/scroll';

const Footer: React.FC = () => {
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

        {/* Monumental Living Radiant White + Fiery Ember Sign-Off Wordmark */}
        <div className="flex items-baseline justify-center mb-14 select-none">
          <span className="living-aura living-aura--white flex items-baseline">
            <span className="living-text flex items-baseline">
              {'SAKIB'.split('').map((char, idx) => (
                <span
                  key={idx}
                  className="inline-block font-display font-black text-[clamp(4.6rem,18vw,14rem)] leading-[0.88] tracking-[-0.045em] pb-2 text-white transition-transform duration-300 hover:-translate-y-2"
                  style={{
                    textShadow:
                      '0 0 18px rgba(255,255,255,0.72), 0 0 44px rgba(220,238,255,0.4), 0 -10px 70px rgba(255,255,255,0.26)',
                  }}
                >
                  {char}
                </span>
              ))}
            </span>
          </span>
          <span className="relative inline-block">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 bottom-[14%] -translate-x-1/2 w-28 sm:w-44 h-28 sm:h-44 rounded-full will-change-[transform,opacity]"
              style={{
                background:
                  'radial-gradient(circle at 50% 58%, rgba(255,102,34,0.62) 0%, rgba(251,146,60,0.24) 44%, transparent 72%)',
                animation: 'flame-flicker 3.4s ease-in-out infinite',
              }}
            />
            <span
              className="relative z-10 inline-block font-display font-black text-[clamp(4.6rem,18vw,14rem)] leading-[0.88] tracking-[-0.045em] pb-2 text-[#ff6a2b] transition-transform duration-300 hover:-translate-y-2"
              style={{
                textShadow:
                  '0 0 18px rgba(255,106,43,0.95), 0 0 46px rgba(255,69,0,0.72), 0 -12px 72px rgba(251,146,60,0.55)',
              }}
            >
              .
            </span>
          </span>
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
