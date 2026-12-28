import React, { useRef } from 'react';
import { ArrowUp } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';
import { scrollToTop } from '../utils/scroll';

const Footer: React.FC = () => {
  const mistRef = useRef<HTMLDivElement | null>(null);

  const handleTop = () => {
    audioEngine.playClick();
    scrollToTop();
  };

  // Interactive per-letter magnetic hover physics on the monumental SAKIB. wordmark
  const handleLetterMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ry = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    el.style.transform = `translate3d(${(rx * 18).toFixed(1)}px, ${(ry * 16 - 10).toFixed(1)}px, 0) scale(1.045)`;
  };

  const handleLetterLeave = (e: React.MouseEvent<HTMLSpanElement>) => {
    e.currentTarget.style.transform = 'translate3d(0px, 0px, 0) scale(1)';
  };

  const handleWordMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const mist = mistRef.current;
    if (!mist) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ry = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    mist.style.transform = `translate3d(${(rx * 44).toFixed(1)}px, ${(ry * 22).toFixed(1)}px, 0)`;
  };

  const handleWordLeave = () => {
    if (mistRef.current) {
      mistRef.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
  };

  return (
    <footer
      className="w-full relative overflow-hidden pt-24 pb-16 border-t border-white/[0.07] z-10"
      style={{
        background:
          'radial-gradient(closest-side at 24% 100%, rgba(29, 78, 216, 0.14), rgba(29, 78, 216, 0) 100%), radial-gradient(closest-side at 76% 100%, rgba(255, 90, 31, 0.14), rgba(255, 90, 31, 0) 100%), #07080c',
      }}
    >
      <div className="max-w-[1380px] mx-auto px-5 md:px-10 relative z-10 flex flex-col items-center">
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.05] border border-white/12 text-[11px] font-mono tracking-[0.2em] uppercase text-white/85 mb-14">
          <span className="w-2 h-2 rounded-full bg-[#ff5a1f] animate-pulse" />
          <span>OPEN FOR 2026 FULL-STACK &amp; APPLIED AI ROLES</span>
        </div>

        {/* Monumental Razor-Sharp Wordmark + Infinite-Fade Boundary-Free Ambient Mist + Per-Letter Magnetic Physics */}
        <div
          onMouseMove={handleWordMove}
          onMouseLeave={handleWordLeave}
          className="relative flex items-baseline justify-center mb-16 select-none py-6 px-12"
        >
          {/* Wide Boundary-Free Exponential-Decay Mist Cloud behind SAKIB. (ZERO circle cutoff!) */}
          <div
            ref={mistRef}
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-36 -inset-y-24 -z-10 transition-transform duration-700 ease-out will-change-transform animate-mist-breathe"
            style={{
              background:
                'radial-gradient(closest-side at 44% 52%, rgba(255,255,255,0.16) 0%, rgba(215,236,255,0.08) 38%, rgba(255,255,255,0.02) 68%, rgba(255,255,255,0) 100%), radial-gradient(closest-side at 80% 62%, rgba(255,96,32,0.28) 0%, rgba(251,146,60,0.11) 36%, rgba(255,90,31,0.025) 68%, rgba(255,90,31,0) 100%)',
            }}
          />

          {'SAKIB'.split('').map((char, idx) => (
            <span
              key={idx}
              onMouseMove={handleLetterMove}
              onMouseLeave={handleLetterLeave}
              className="magnetic-word-item inline-block font-display font-black text-[clamp(4.6rem,18vw,14rem)] leading-[0.88] tracking-[-0.045em] pb-2 text-white"
              style={{
                textShadow: '0 4px 28px rgba(255, 255, 255, 0.16)',
              }}
            >
              {char}
            </span>
          ))}

          <span
            onMouseMove={handleLetterMove}
            onMouseLeave={handleLetterLeave}
            className="magnetic-word-item inline-block font-display font-black text-[clamp(4.6rem,18vw,14rem)] leading-[0.88] tracking-[-0.045em] pb-2 text-[#ff6a2b]"
            style={{
              textShadow: '0 4px 26px rgba(255, 102, 34, 0.42)',
            }}
          >
            .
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
