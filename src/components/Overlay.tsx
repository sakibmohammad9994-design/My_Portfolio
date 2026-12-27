import React, { useState } from 'react';
import { motion, MotionValue, useTransform } from 'framer-motion';
import { ArrowDown, ArrowDownRight, Copy, Check, Mail, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { audioEngine } from '../utils/audioEngine';

interface OverlayProps {
  scrollYProgress: MotionValue<number>;
  onOpenAI: () => void;
}

const Overlay: React.FC<OverlayProps> = ({ scrollYProgress, onOpenAI }) => {
  const [copied, setCopied] = useState(false);

  // Section 1 (0% -> 22%): Center Opening Title — Sakib looking upward heroically
  const s1Opacity = useTransform(scrollYProgress, [0, 0.14, 0.23], [1, 1, 0]);
  const s1Y = useTransform(scrollYProgress, [0, 0.23], [0, -75]);

  // Section 2 (26% -> 51%): Left Aligned — "I build digital experiences." (fiery ember)
  const s2Opacity = useTransform(scrollYProgress, [0.23, 0.31, 0.44, 0.52], [0, 1, 1, 0]);
  const s2Y = useTransform(scrollYProgress, [0.23, 0.32, 0.52], [55, 0, -55]);

  // Section 3 (53% -> 77%): Right Aligned — "Bridging design and engineering." (electric sapphire)
  const s3Opacity = useTransform(scrollYProgress, [0.51, 0.59, 0.71, 0.79], [0, 1, 1, 0]);
  const s3Y = useTransform(scrollYProgress, [0.51, 0.6, 0.79], [55, 0, -55]);

  // Section 4 (80% -> 100%): Center Eye-Contact Climax as Sakib looks directly at the screen!
  const s4Opacity = useTransform(scrollYProgress, [0.78, 0.87, 0.97, 1], [0, 1, 1, 0.92]);
  const s4Y = useTransform(scrollYProgress, [0.78, 0.88], [45, 0]);
  const s4PointerEvents = useTransform(scrollYProgress, (v) => (v > 0.78 ? 'auto' : 'none'));

  // Right-edge minimal vertical progress line
  const railScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(PERSONAL_INFO.emailPrimary);
      audioEngine.playHarmonic();
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore
    }
  };

  return (
    <div className="absolute inset-0 z-10 pointer-events-none select-none overflow-hidden">
      {/* Right-Edge Minimal Scrollytelling Progress Rail */}
      <div className="hidden md:flex fixed right-7 top-1/2 -translate-y-1/2 z-20 flex-col items-center gap-3 pointer-events-none">
        <span className="font-mono text-[9px] tracking-[0.24em] uppercase text-white/40 [writing-mode:vertical-rl]">
          SCROLL
        </span>
        <div className="w-[2px] h-28 bg-white/10 rounded-full overflow-hidden relative">
          <motion.div
            style={{ scaleY: railScaleY, transformOrigin: 'top' }}
            className="w-full h-full bg-gradient-to-b from-[#38bdf8] via-white to-[#ff5a1f]"
          />
        </div>
      </div>

      {/* BEAT 1 — 0% SCROLL (Center Bottom-Weighted so Portrait Face & Eyes Shine Unobstructed) */}
      <motion.div
        style={{ opacity: s1Opacity, y: s1Y }}
        className="absolute inset-0 flex flex-col items-center justify-end pb-14 sm:pb-16 px-6 text-center"
      >
        <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#09090d]/75 border border-white/15 backdrop-blur-xl text-[9.5px] sm:text-[11px] font-mono tracking-[0.16em] sm:tracking-[0.22em] uppercase text-white/85 whitespace-nowrap mb-4 shadow-2xl">
          <span className="w-1.5 h-1.5 rounded-full bg-[#ff5a1f] animate-pulse flex-shrink-0" />
          <span>AVAILABLE FOR 2026 · FULL-STACK &amp; AI</span>
        </div>

        <h1 className="font-display font-extrabold text-[clamp(2.5rem,7vw,6.2rem)] leading-[0.95] tracking-[-0.04em] text-white drop-shadow-[0_12px_40px_rgba(0,0,0,0.85)]">
          Abdullah Al <span className="text-gradient-dual">Sakib.</span>
        </h1>

        <p className="mt-3 text-sm sm:text-lg md:text-xl font-medium text-white/75 tracking-[-0.01em] max-w-xl drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
          Creative Developer &amp; Applied AI Systems Engineer.
        </p>

        <div className="mt-7 flex items-center gap-2.5 text-[11px] font-mono tracking-[0.24em] uppercase text-white/60">
          <span>Scroll to awaken</span>
          <ArrowDown className="w-3.5 h-3.5 text-[#ff5a1f] animate-bounce" />
        </div>
      </motion.div>

      {/* BEAT 2 — 30% SCROLL (Left Aligned in Cool Deep-Blue Negative Space) */}
      <motion.div
        style={{ opacity: s2Opacity, y: s2Y }}
        className="absolute inset-0 flex items-center justify-start px-6 sm:px-12 lg:px-20 max-w-[1440px] mx-auto"
      >
        <div className="max-w-md sm:max-w-lg rounded-3xl sm:rounded-none bg-[#09090d]/55 sm:bg-transparent backdrop-blur-md sm:backdrop-blur-none p-6 sm:p-0 border border-white/10 sm:border-none">
          <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#fb923c] mb-3 flex items-center gap-2">
            <span className="w-5 h-px bg-[#ff5a1f]" />
            <span>01 // DIGITAL CRAFT</span>
          </p>
          <h2 className="font-display font-extrabold text-[clamp(2.4rem,5.4vw,4.7rem)] leading-[0.98] tracking-[-0.035em] text-white drop-shadow-[0_10px_35px_rgba(0,0,0,0.9)]">
            I build digital <br />
            <span className="text-gradient-ember">experiences.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed max-w-sm drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)]">
            High-velocity React 19 interfaces, sub-100ms WebSocket arenas, and offline-first web
            applications engineered to feel effortless.
          </p>
        </div>
      </motion.div>

      {/* BEAT 3 — 60% SCROLL (Right Aligned in Clean Dark Negative Space) */}
      <motion.div
        style={{ opacity: s3Opacity, y: s3Y }}
        className="absolute inset-0 flex items-center justify-end px-6 sm:px-12 lg:px-20 max-w-[1440px] mx-auto"
      >
        <div className="max-w-md sm:max-w-lg text-left sm:text-right rounded-3xl sm:rounded-none bg-[#09090d]/55 sm:bg-transparent backdrop-blur-md sm:backdrop-blur-none p-6 sm:p-0 border border-white/10 sm:border-none">
          <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#38bdf8] mb-3 flex items-center sm:justify-end gap-2">
            <span>02 // APPLIED INTELLIGENCE</span>
            <span className="w-5 h-px bg-[#38bdf8]" />
          </p>
          <h2 className="font-display font-extrabold text-[clamp(2.4rem,5.4vw,4.7rem)] leading-[0.98] tracking-[-0.035em] text-white drop-shadow-[0_10px_35px_rgba(0,0,0,0.9)]">
            Bridging design <br />
            <span className="text-gradient-sapphire">and engineering.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed max-w-sm sm:ml-auto drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)]">
            Google Gemini RAG architectures, PostgreSQL + pgvector semantic retrieval, and clean
            full-stack systems built from IIUC Chittagong for global teams.
          </p>
        </div>
      </motion.div>

      {/* BEAT 4 — 85%–100% SCROLL (Direct Eye-Contact Climax + Interactive CTAs) */}
      <motion.div
        style={{ opacity: s4Opacity, y: s4Y, pointerEvents: s4PointerEvents }}
        className="absolute inset-0 flex flex-col items-center justify-end pb-14 sm:pb-16 px-6 text-center"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#09090d]/75 border border-white/15 backdrop-blur-xl font-mono text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#fdba74] mb-4 shadow-2xl">
          <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] animate-pulse" />
          <span>03 // READY TO SHIP</span>
        </div>
        <h2 className="font-display font-extrabold text-[clamp(2.2rem,5.5vw,4.8rem)] leading-[0.96] tracking-[-0.035em] text-white drop-shadow-[0_12px_40px_rgba(0,0,0,0.95)]">
          Turning bold ideas <span className="text-gradient-dual">into reality.</span>
        </h2>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href="#projects"
            onClick={() => audioEngine.playClick()}
            className="btn-cinema-ember group"
          >
            <span>Explore Selected Work</span>
            <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>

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
                <Copy className="w-3.5 h-3.5 opacity-55 group-hover:opacity-100" />
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              onOpenAI();
            }}
            className="btn-cinema-glass border-[#38bdf8]/35 text-[#bae6fd] hover:border-[#38bdf8]"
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
