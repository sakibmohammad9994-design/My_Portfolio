import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Copy, Check, Github, Linkedin, ExternalLink, Mail, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

const customEase = [0.16, 1, 0.3, 1];

const HeroSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(PERSONAL_INFO.emailPrimary);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (e) {
      setCopied(false);
    }
  };

  return (
    <section id="hero" className="w-full min-h-screen pt-36 pb-20 px-6 md:px-12 max-w-[1360px] mx-auto flex flex-col justify-center relative z-10">
      
      {/* Background Subtle Gradient Atmosphere */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[var(--mint)]/5 blur-[160px] rounded-full pointer-events-none -z-10" />

      {/* Top Meta Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: customEase }}
        className="flex items-center gap-3 mb-6"
      >
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121210] border border-[var(--line)] text-xs font-mono text-[var(--paper-muted)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--mint)] animate-ping" />
          <span>00 / THE WORKSHOP</span>
        </div>
        <span className="text-xs font-mono text-[var(--paper-faint)] hidden sm:inline">
          CHITTAGONG · UTC+6 · AVAILABLE FOR Q4 ROLES
        </span>
      </motion.div>

      {/* Main Editorial Layout: Grid with Headline on Left, Portrait & Dossier on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Column: Typography & CTAs (7 cols) */}
        <div className="lg:col-span-7 flex flex-col items-start z-20">
          
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: customEase }}
            className="text-[clamp(2.75rem,5.5vw,5.5rem)] font-normal text-[var(--paper)] leading-[1.04] tracking-[-0.03em] mb-6 font-serif"
          >
            Engineering software with <br className="hidden sm:inline" />
            <span className="italic text-[var(--mint)] font-serif">architectural discipline</span> <br />
            and applied AI.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease: customEase }}
            className="text-base sm:text-lg text-[var(--paper-muted)] max-w-xl leading-relaxed mb-10 font-sans font-normal"
          >
            I'm <span className="text-[var(--paper)] font-medium">Abdullah Al Sakib</span>, a Full-Stack Developer & AI Enthusiast based in Chittagong. Final-year CSE undergraduate at IIUC, translating complex workflows into fast, resilient web applications and intelligent systems.
          </motion.p>

          {/* Action Row */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: customEase }}
            className="flex flex-wrap items-center gap-4 w-full sm:w-auto"
          >
            {/* Quick-Copy Email Pill (Exact prestige interaction from Afridi's portfolio) */}
            <button
              onClick={handleCopyEmail}
              className="btn-editorial-solid flex items-center gap-2.5 group cursor-pointer"
              title="Click to copy email address"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#10b981]" />
                  <span>Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Mail className="w-4 h-4 text-[var(--ink)]" />
                  <span>{PERSONAL_INFO.emailPrimary}</span>
                  <Copy className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 transition-opacity ml-1" />
                </>
              )}
            </button>

            {/* Jump to Work */}
            <a 
              href="#projects" 
              className="btn-editorial-ghost flex items-center gap-2 group"
            >
              <span>Selected Work</span>
              <ArrowDown className="w-4 h-4 text-[var(--paper-muted)] group-hover:text-[var(--paper)] group-hover:translate-y-0.5 transition-all" />
            </a>
          </motion.div>

          {/* Social Proof & Quick Handles */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.55, ease: customEase }}
            className="flex items-center gap-6 mt-12 pt-8 border-t border-[var(--line)] w-full max-w-lg"
          >
            <div className="flex items-center gap-4 text-xs font-mono text-[var(--paper-muted)]">
              <a 
                href="https://github.com/sakibmohammad9994-design" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-[var(--paper)] transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <span className="text-[var(--line-strong)]">/</span>
              <a 
                href="https://kaggle.com/" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-[var(--paper)] transition-colors"
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>Kaggle</span>
              </a>
              <span className="text-[var(--line-strong)]">/</span>
              <a 
                href="https://x.com/" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-[var(--paper)] transition-colors"
              >
                <span>X / Twitter</span>
              </a>
            </div>

            <div className="ml-auto font-mono text-[11px] text-[var(--paper-faint)] tabular-nums">
              CGPA &gt; 3.00
            </div>
          </motion.div>
        </div>

        {/* Right Column: Editorial Portrait Frame (5 cols) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: customEase }}
          className="lg:col-span-5 relative flex justify-center lg:justify-end"
        >
          {/* Studio Framing Card */}
          <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-3xl overflow-hidden bg-[#141412] border border-[var(--line-strong)] shadow-2xl p-2.5">
            
            {/* Inner Image Container */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#0c0c0a]">
              <img 
                src={`${import.meta.env.BASE_URL}sakib-bw-suit.png`} 
                alt={PERSONAL_INFO.name}
                className="w-full h-full object-cover object-[50%_15%] grayscale contrast-[1.15] opacity-90 transition-all duration-700 hover:scale-102 hover:grayscale-0"
              />

              {/* Editorial Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a09] via-transparent to-transparent opacity-70" />

              {/* Bottom Caption Pill */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between p-3 rounded-xl bg-[#0e0e0d]/80 backdrop-blur-md border border-[var(--line)]">
                <div>
                  <p className="text-xs font-sans font-medium text-[var(--paper)]">Abdullah Al Sakib</p>
                  <p className="text-[10px] font-mono text-[var(--paper-muted)]">IIUC · Dept. of CSE</p>
                </div>
                <div className="w-2 h-2 rounded-full bg-[var(--mint)]" />
              </div>
            </div>

            {/* Corner Decorative Hairline Elements */}
            <div className="absolute top-4 right-4 font-mono text-[9px] text-[var(--paper-faint)] tracking-widest uppercase">
              STUDIO // 2026
            </div>
          </div>
        </motion.div>
      </div>

    </section>
  );
};

export default HeroSection;
