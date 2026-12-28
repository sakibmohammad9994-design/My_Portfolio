import React, { useState } from 'react';
import { motion, MotionValue, useTransform, useMotionValueEvent } from 'framer-motion';
import { ArrowDown, ArrowDownRight, Copy, Check, Mail, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { audioEngine } from '../utils/audioEngine';
import { scrollToId } from '../utils/scroll';

interface OverlayProps {
  scrollYProgress: MotionValue<number>;
  onOpenAI: () => void;
  onJumpToBeat: (fraction: number) => void;
}

const CHAPTERS = [
  { id: 0, label: 'Intro', target: 0 },
  { id: 1, label: 'Craft', target: 0.36 },
  { id: 2, label: 'AI', target: 0.64 },
  { id: 3, label: 'Ready', target: 0.94 },
];

const Overlay: React.FC<OverlayProps> = ({ scrollYProgress, onOpenAI, onJumpToBeat }) => {
  const [copied, setCopied] = useState(false);
  const [activeBeat, setActiveBeat] = useState(0);

  // Track which story beat is currently interactive so buttons are ALWAYS reliably clickable/touchable
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const next = v < 0.22 ? 0 : v < 0.51 ? 1 : v < 0.77 ? 2 : 3;
    if (next !== activeBeat) setActiveBeat(next);
  });

  // Smooth GPU-only transforms for each story beat
  const s1Opacity = useTransform(scrollYProgress, [0, 0.14, 0.23], [1, 1, 0]);
  const s1Y = useTransform(scrollYProgress, [0, 0.23], [0, -56]);

  const s2Opacity = useTransform(scrollYProgress, [0.22, 0.30, 0.44, 0.52], [0, 1, 1, 0]);
  const s2Y = useTransform(scrollYProgress, [0.22, 0.31, 0.52], [40, 0, -40]);

  const s3Opacity = useTransform(scrollYProgress, [0.50, 0.58, 0.71, 0.79], [0, 1, 1, 0]);
  const s3Y = useTransform(scrollYProgress, [0.50, 0.59, 0.79], [40, 0, -40]);

  const s4Opacity = useTransform(scrollYProgress, [0.77, 0.86, 1], [0, 1, 1]);
  const s4Y = useTransform(scrollYProgress, [0.77, 0.87], [36, 0]);

  const railScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(PERSONAL_INFO.emailPrimary);
      audioEngine.playHarmonic();
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback copy for older browsers
      const ta = document.createElement('textarea');
      ta.value = PERSONAL_INFO.emailPrimary;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="absolute inset-0 z-10 pointer-events-none select-none overflow-hidden">
      {/* Right-Edge Interactive Chapter Scrubber */}
      <div className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3 pointer-events-auto">
        {CHAPTERS.map((ch) => {
          const isCurrent = activeBeat === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onJumpToBeat(ch.target);
              }}
              title={`Jump to ${ch.label}`}
              aria-label={`Jump to chapter ${ch.label}`}
              className="group flex items-center gap-2 py-0.5"
            >
              <span
                className={`font-mono text-[9px] tracking-[0.18em] uppercase transition-opacity ${
                  isCurrent ? 'text-white opacity-100' : 'text-white/40 opacity-0 group-hover:opacity-100'
                }`}
              >
                {ch.label}
              </span>
              <span
                className={`rounded-full transition-all ${
                  isCurrent
                    ? 'w-2.5 h-2.5 bg-[#ff5a1f] shadow-[0_0_10px_#ff5a1f]'
                    : 'w-1.5 h-1.5 bg-white/30 group-hover:bg-[#38bdf8]'
                }`}
              />
            </button>
          );
        })}
        <div className="w-[2px] h-16 bg-white/10 rounded-full overflow-hidden mt-1">
          <motion.div
            style={{ scaleY: railScaleY, transformOrigin: 'top' }}
            className="w-full h-full bg-gradient-to-b from-[#38bdf8] via-white to-[#ff5a1f]"
          />
        </div>
      </div>

      {/* BEAT 1 — 0% SCROLL (Center Bottom-Weighted) */}
      <motion.div
        style={{ opacity: s1Opacity, y: s1Y }}
        className={`absolute inset-0 flex flex-col items-center justify-end pb-12 sm:pb-16 px-5 text-center will-change-transform ${
          activeBeat === 0 ? 'z-20' : 'z-10'
        }`}
      >
        <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#09090d]/85 border border-white/15 text-[9.5px] sm:text-[11px] font-mono tracking-[0.15em] sm:tracking-[0.22em] uppercase text-white/90 whitespace-nowrap mb-4 shadow-xl">
          <span className="w-1.5 h-1.5 rounded-full bg-[#ff5a1f] animate-pulse flex-shrink-0" />
          <span>AVAILABLE FOR 2026 · FULL-STACK &amp; AI</span>
        </div>

        <h1 className="font-display font-extrabold text-[clamp(2.4rem,7vw,6rem)] leading-[0.95] tracking-[-0.04em] text-white drop-shadow-[0_10px_32px_rgba(0,0,0,0.85)]">
          Abdullah Al <span className="text-gradient-dual">Sakib.</span>
        </h1>

        <p className="mt-3 text-sm sm:text-lg md:text-xl font-medium text-white/80 tracking-[-0.01em] max-w-xl drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
          Creative Developer &amp; Applied AI Systems Engineer.
        </p>

        {/* Real Clickable Hero Controls */}
        <div
          className={`mt-6 flex flex-wrap items-center justify-center gap-3 ${
            activeBeat === 0 ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              onJumpToBeat(0.36);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/18 text-[11px] font-mono tracking-[0.2em] uppercase text-white transition-all active:scale-95"
          >
            <span>Scroll Story</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#ff5a1f] animate-bounce" />
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              scrollToId('projects');
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ff5a1f] hover:bg-[#ea580c] text-[11px] font-mono font-semibold tracking-[0.16em] uppercase text-white transition-all shadow-[0_8px_24px_rgba(255,90,31,0.4)] active:scale-95"
          >
            <span>View Projects</span>
            <ArrowDownRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </motion.div>

      {/* BEAT 2 — ~35% SCROLL (Left Aligned) */}
      <motion.div
        style={{ opacity: s2Opacity, y: s2Y }}
        className={`absolute inset-0 flex items-center justify-start px-5 sm:px-12 lg:px-20 max-w-[1440px] mx-auto will-change-transform ${
          activeBeat === 1 ? 'z-20' : 'z-10'
        }`}
      >
        <div
          className={`max-w-md sm:max-w-lg rounded-3xl sm:rounded-none bg-[#09090d]/78 sm:bg-transparent p-6 sm:p-0 border border-white/10 sm:border-none ${
            activeBeat === 1 ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#fb923c] mb-3 flex items-center gap-2">
            <span className="w-5 h-px bg-[#ff5a1f]" />
            <span>01 // DIGITAL CRAFT</span>
          </p>
          <h2 className="font-display font-extrabold text-[clamp(2.2rem,5.2vw,4.5rem)] leading-[0.98] tracking-[-0.035em] text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)]">
            I build digital <br />
            <span className="text-gradient-ember">experiences.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed max-w-sm drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
            High-velocity React 19 interfaces, sub-100ms WebSocket arenas, and offline-first web
            applications engineered to feel effortless.
          </p>
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              scrollToId('projects');
            }}
            className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#09090d]/85 border border-[#ff5a1f]/45 hover:bg-[#ff5a1f] text-xs font-mono uppercase tracking-wider text-white transition-all active:scale-95"
          >
            <span>See Live Apps</span>
            <ArrowDownRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </motion.div>

      {/* BEAT 3 — ~64% SCROLL (Right Aligned) */}
      <motion.div
        style={{ opacity: s3Opacity, y: s3Y }}
        className={`absolute inset-0 flex items-center justify-end px-5 sm:px-12 lg:px-20 max-w-[1440px] mx-auto will-change-transform ${
          activeBeat === 2 ? 'z-20' : 'z-10'
        }`}
      >
        <div
          className={`max-w-md sm:max-w-lg text-left sm:text-right rounded-3xl sm:rounded-none bg-[#09090d]/78 sm:bg-transparent p-6 sm:p-0 border border-white/10 sm:border-none ${
            activeBeat === 2 ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#38bdf8] mb-3 flex items-center sm:justify-end gap-2">
            <span>02 // APPLIED INTELLIGENCE</span>
            <span className="w-5 h-px bg-[#38bdf8]" />
          </p>
          <h2 className="font-display font-extrabold text-[clamp(2.2rem,5.2vw,4.5rem)] leading-[0.98] tracking-[-0.035em] text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)]">
            Bridging design <br />
            <span className="text-gradient-sapphire">and engineering.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed max-w-sm sm:ml-auto drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
            Google Gemini RAG architectures, PostgreSQL + pgvector semantic retrieval, and clean
            full-stack systems built from IIUC Chittagong for global teams.
          </p>
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              scrollToId('research');
            }}
            className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#09090d]/85 border border-[#38bdf8]/45 hover:bg-[#38bdf8] hover:text-[#09090d] text-xs font-mono uppercase tracking-wider text-[#bae6fd] transition-all active:scale-95"
          >
            <span>Explore AI Stack</span>
            <ArrowDownRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </motion.div>

      {/* BEAT 4 — ~86%–100% SCROLL (Direct Eye-Contact Climax + Guaranteed Touchable CTAs) */}
      <motion.div
        style={{ opacity: s4Opacity, y: s4Y }}
        className={`absolute inset-0 flex flex-col items-center justify-end pb-12 sm:pb-16 px-5 text-center will-change-transform ${
          activeBeat === 3 ? 'z-20' : 'z-10'
        }`}
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#09090d]/85 border border-white/15 font-mono text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#fdba74] mb-4 shadow-xl">
          <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] animate-pulse" />
          <span>03 // READY TO SHIP</span>
        </div>

        <h2 className="font-display font-extrabold text-[clamp(2.1rem,5.5vw,4.6rem)] leading-[0.96] tracking-[-0.035em] text-white drop-shadow-[0_12px_36px_rgba(0,0,0,0.95)]">
          Turning bold ideas <span className="text-gradient-dual">into reality.</span>
        </h2>

        <div
          className={`mt-6 flex flex-wrap items-center justify-center gap-3 ${
            activeBeat === 3 ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              scrollToId('projects');
            }}
            className="btn-cinema-ember group"
          >
            <span>Explore Selected Work</span>
            <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </button>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="btn-cinema-glass group"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#38bdf8]" />
                <span className="text-[#38bdf8]">Email Copied!</span>
              </>
            ) : (
              <>
                <Mail className="w-4 h-4 text-[#fb923c]" />
                <span>{PERSONAL_INFO.emailPrimary}</span>
                <Copy className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              onOpenAI();
            }}
            className="btn-cinema-glass border-[#38bdf8]/40 text-[#bae6fd] hover:border-[#38bdf8]"
          >
            <Sparkles className="w-4 h-4 text-[#38bdf8]" />
            <span>Ask Aether AI</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Overlay;
