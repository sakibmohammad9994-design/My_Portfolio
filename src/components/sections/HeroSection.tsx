import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, Copy, Check, Sparkles, Mail, Github, Terminal, Globe } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { audioEngine } from '../../utils/audioEngine';

interface HeroSectionProps {
  onOpenAI: () => void;
}

const atelierEase = [0.16, 1, 0.3, 1] as const;

const HeroSection: React.FC<HeroSectionProps> = ({ onOpenAI }) => {
  const [copied, setCopied] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);

  // Subtle 3D tilt physics for the luxury portrait plate
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 200, damping: 24 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 200, damping: 24 });

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleCardLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(PERSONAL_INFO.emailPrimary);
      audioEngine.playHarmonic();
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="hero"
      className="w-full min-h-screen pt-28 sm:pt-32 pb-20 px-5 md:px-10 max-w-[1440px] mx-auto flex flex-col justify-between relative z-10"
    >
      {/* Top Architectural Index Row */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.1, ease: atelierEase }}
        className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#f4f0e8]/[0.08]"
      >
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#131318]/80 border border-[#d8b982]/30 text-[10px] font-mono tracking-[0.2em] uppercase text-[#f2dab0]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6de4d4] animate-pulse" />
            00 // ATELIER MONOLITH
          </span>
          <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#9c978d] hidden md:inline">
            22.3569° N · 91.7832° E · CHITTAGONG
          </span>
        </div>

        <div className="flex items-center gap-4 text-[10px] font-mono tracking-[0.2em] uppercase text-[#9c978d]">
          <span>IIUC CSE FINALIST</span>
          <span className="text-[#d8b982]">✦</span>
          <span className="text-[#f4f0e8]">EDITION IV · 2026</span>
        </div>
      </motion.div>

      {/* Center Magazine-Cover Asymmetric Composition */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center my-auto py-10 lg:py-14">
        {/* Left Monumental Typography Column (7 cols) */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <div className="overflow-hidden mb-3">
            <motion.p
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.18, ease: atelierEase }}
              className="font-mono text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#d8b982]"
            >
              FULL-STACK ARCHITECT · APPLIED AI &amp; RAG SYSTEMS
            </motion.p>
          </div>

          <h1 className="w-full mb-7">
            <div className="overflow-hidden">
              <motion.span
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.05, delay: 0.25, ease: atelierEase }}
                className="block font-serif text-[clamp(3.6rem,8.4vw,7.8rem)] leading-[0.88] tracking-[-0.035em] text-[#f4f0e8]"
              >
                Abdullah
              </motion.span>
            </div>
            <div className="overflow-hidden flex items-baseline gap-4 flex-wrap">
              <motion.span
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.1, delay: 0.34, ease: atelierEase }}
                className="block font-serif italic text-[clamp(3.6rem,8.4vw,7.8rem)] leading-[0.9] tracking-[-0.035em] text-transparent bg-clip-text bg-gradient-to-r from-[#f2dab0] via-[#d8b982] to-[#f4f0e8]"
              >
                Al Sakib.
              </motion.span>
              <motion.span
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.55, ease: atelierEase }}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#6de4d4]/30 bg-[#6de4d4]/[0.07] text-[10px] font-mono tracking-[0.18em] uppercase text-[#6de4d4] -translate-y-2"
              >
                <Globe className="w-3 h-3" />
                GLOBAL REMOTE
              </motion.span>
            </div>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.48, ease: atelierEase }}
            className="text-base sm:text-lg text-[#b7b1a6] max-w-xl leading-[1.7] font-sans font-normal mb-9"
          >
            Engineering software with{' '}
            <span className="text-[#f4f0e8] font-medium">architectural discipline</span> and applied
            intelligence. Final-semester CSE builder at{' '}
            <span className="text-[#f2dab0]">IIUC</span> crafting React 19 platforms, pgvector RAG
            engines, and sub-100ms real-time systems.
          </motion.p>

          {/* Primary Action Trio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease: atelierEase }}
            className="flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              onClick={() => audioEngine.playClick()}
              data-cursor="EXPLORE"
              className="btn-gold-solid group"
            >
              <span>Enter Exhibition</span>
              <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              data-cursor={copied ? 'COPIED' : 'COPY'}
              className="btn-atelier-ghost group"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#6de4d4]" />
                  <span className="text-[#6de4d4]">Email Copied!</span>
                </>
              ) : (
                <>
                  <Mail className="w-4 h-4 text-[#d8b982]" />
                  <span>{PERSONAL_INFO.emailPrimary}</span>
                  <Copy className="w-3.5 h-3.5 opacity-45 group-hover:opacity-100 transition-opacity" />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onOpenAI();
              }}
              data-cursor="CHAT"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#6de4d4]/35 bg-[#091414]/85 backdrop-blur-xl hover:bg-[#0f2222]/95 text-xs font-mono uppercase tracking-[0.14em] text-[#6de4d4] transition-all shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ask Aether AI</span>
            </button>
          </motion.div>
        </div>

        {/* Right Interactive 3D-Tilt Editorial Portrait Monolith (5 cols) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.15, delay: 0.35, ease: atelierEase }}
          className="lg:col-span-5 flex justify-center lg:justify-end perspective-[1200px]"
        >
          <motion.div
            ref={cardRef}
            onMouseMove={handleCardMove}
            onMouseLeave={handleCardLeave}
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            data-cursor="PORTRAIT"
            className="relative w-full max-w-[400px] rounded-[30px] p-3 bg-gradient-to-b from-[#1a1a20]/90 via-[#0e0e12]/95 to-[#09090c]/95 border border-[#d8b982]/25 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.85)] group"
          >
            {/* Architectural Corner Registration Ticks */}
            <span className="absolute top-3 left-3 w-3 h-3 border-t border-l border-[#d8b982]/60 rounded-tl-lg pointer-events-none" />
            <span className="absolute top-3 right-3 w-3 h-3 border-t border-r border-[#d8b982]/60 rounded-tr-lg pointer-events-none" />
            <span className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-[#d8b982]/60 rounded-bl-lg pointer-events-none" />
            <span className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-[#d8b982]/60 rounded-br-lg pointer-events-none" />

            {/* Clean Full-Frame Portrait Container (zero ugly cropping!) */}
            <div className="relative aspect-[4/5] w-full rounded-[22px] overflow-hidden bg-[#0a0a0c]">
              <img
                src={`${import.meta.env.BASE_URL}sakib-bw-suit.png`}
                alt="Abdullah Al Sakib Editorial Portrait"
                className="w-full h-full object-cover object-top contrast-[1.08] brightness-[0.96] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />

              {/* Subtle Editorial Lighting Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#060607]/90 via-transparent to-[#060607]/25 pointer-events-none" />

              {/* Top Viewfinder HUD Overlay */}
              <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between text-[9px] font-mono tracking-[0.2em] uppercase text-[#f4f0e8]/75">
                <span className="px-2 py-0.5 rounded bg-black/45 backdrop-blur-md border border-white/10">
                  PLATE 01
                </span>
                <span className="px-2 py-0.5 rounded bg-black/45 backdrop-blur-md border border-[#d8b982]/30 text-[#f2dab0]">
                  MONOCHROME
                </span>
              </div>

              {/* Bottom Editorial Dossier Plaque */}
              <div className="absolute bottom-3.5 left-3.5 right-3.5 p-3.5 rounded-2xl bg-[#09090c]/82 backdrop-blur-xl border border-[#f4f0e8]/12 flex items-center justify-between gap-3">
                <div>
                  <p className="font-serif text-lg leading-tight text-[#f4f0e8]">Abdullah Al Sakib</p>
                  <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#d8b982] mt-0.5">
                    B.Sc. CSE · CGPA &gt; 3.00 · IIUC
                  </p>
                </div>
                <div className="flex flex-col items-end">
                  <span className="w-2 h-2 rounded-full bg-[#6de4d4] shadow-[0_0_10px_#6de4d4]" />
                  <span className="font-mono text-[9px] text-[#9c978d] mt-1">ACTIVE</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Proof & Social Rail */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.72 }}
        className="flex flex-wrap items-center justify-between gap-6 pt-6 border-t border-[#f4f0e8]/[0.08] text-xs font-mono text-[#9c978d]"
      >
        <div className="flex items-center gap-5 flex-wrap">
          <a
            href="https://github.com/sakibmohammad9994-design"
            target="_blank"
            rel="noreferrer"
            data-cursor="GITHUB ↗"
            className="flex items-center gap-1.5 hover:text-[#f2dab0] transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GITHUB</span>
          </a>
          <span className="text-[#f4f0e8]/15">/</span>
          <a
            href="https://kaggle.com/"
            target="_blank"
            rel="noreferrer"
            data-cursor="KAGGLE ↗"
            className="flex items-center gap-1.5 hover:text-[#f2dab0] transition-colors"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>KAGGLE</span>
          </a>
          <span className="text-[#f4f0e8]/15">/</span>
          <a
            href="https://x.com/"
            target="_blank"
            rel="noreferrer"
            data-cursor="X ↗"
            className="hover:text-[#f2dab0] transition-colors"
          >
            <span>X · TWITTER</span>
          </a>
        </div>

        <div className="flex items-center gap-6 text-[11px]">
          <span className="hidden sm:inline text-[#615d56]">3 LIVE SYSTEMS SHIPPED</span>
          <a
            href="#about"
            className="text-[#f2dab0] hover:text-[#f4f0e8] transition-colors flex items-center gap-2"
          >
            <span>SCROLL TO DISCOVER</span>
            <span className="inline-block animate-bounce">↓</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
