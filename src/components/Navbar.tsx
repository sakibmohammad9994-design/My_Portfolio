import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Command, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface NavbarProps {
  onOpenCommand: () => void;
  onOpenAI: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
}

const dockSections = [
  { id: 'hero', label: 'Index', shortLabel: 'Home', num: '00' },
  { id: 'about', label: 'Dossier', shortLabel: 'About', num: '01' },
  { id: 'projects', label: 'Exhibition', shortLabel: 'Work', num: '02' },
  { id: 'research', label: 'Lab & Stack', shortLabel: 'Lab', num: '03' },
  { id: 'ledger', label: 'Credentials', shortLabel: 'Bio', num: '04' },
  { id: 'contact', label: 'Dispatch', shortLabel: 'Talk', num: '05' },
];

const Navbar: React.FC<NavbarProps> = ({
  onOpenCommand,
  onOpenAI,
  audioEnabled,
  onToggleAudio,
}) => {
  const [timeString, setTimeString] = useState('');
  const [scrollPct, setScrollPct] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        setTimeString(
          new Intl.DateTimeFormat('en-US', {
            timeZone: 'Asia/Dhaka',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
          }).format(now)
        );
      } catch {
        setTimeString('UTC+6');
      }
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 40);
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(100, Math.round((scrollTop / docHeight) * 100)));

      // Active section spy
      let current = 'hero';
      for (const sec of dockSections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.42) {
            current = sec.id;
          }
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Top Editorial Masthead */}
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#060607]/75 backdrop-blur-xl border-b border-[#f4f0e8]/[0.07] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 flex items-center justify-between gap-4">
          {/* Brand Monogram */}
          <a
            href="#hero"
            onClick={() => audioEngine.playClick()}
            data-cursor="HOME"
            className="flex items-center gap-3 group"
          >
            <div className="w-8 h-8 rounded-full border border-[#d8b982]/40 bg-[#0d0d10] flex items-center justify-center group-hover:border-[#d8b982] transition-colors">
              <span className="font-serif italic text-base text-[#f4f0e8] leading-none">S</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg leading-none text-[#f4f0e8] tracking-tight">
                Abdullah Al Sakib<span className="text-[#d8b982] italic">.</span>
              </span>
              <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#9c978d] mt-0.5 hidden sm:block">
                ATELIER // FULL-STACK &amp; AI
              </span>
            </div>
          </a>

          {/* Center Live Telemetry Strip */}
          <div className="hidden xl:flex items-center gap-5 px-4 py-1.5 rounded-full bg-[#0d0d10]/70 border border-[#f4f0e8]/[0.07] backdrop-blur-md text-[11px] font-mono text-[#9c978d]">
            <span className="flex items-center gap-2 text-[#f4f0e8]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#6de4d4] animate-pulse" />
              OPEN FOR 2026 ROLES
            </span>
            <span className="text-[#f4f0e8]/15">|</span>
            <span>CTG · {timeString || '00:00:00'} UTC+6</span>
            <span className="text-[#f4f0e8]/15">|</span>
            <span className="text-[#d8b982] w-[52px] text-right">
              IDX {String(scrollPct).padStart(2, '0')}%
            </span>
          </div>

          {/* Right Controls: Audio Toggle, Ask AI, Command Palette */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={onToggleAudio}
              data-cursor={audioEnabled ? 'MUTE' : 'SOUND'}
              aria-label={audioEnabled ? 'Mute tactile audio' : 'Enable tactile audio'}
              className={`h-9 px-3 rounded-full border text-[11px] font-mono tracking-wider uppercase flex items-center gap-2 transition-all ${
                audioEnabled
                  ? 'bg-[#d8b982]/15 border-[#d8b982]/50 text-[#f2dab0]'
                  : 'bg-[#0d0d10]/70 border-[#f4f0e8]/10 text-[#9c978d] hover:text-[#f4f0e8] hover:border-[#f4f0e8]/25'
              }`}
            >
              {audioEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span className="hidden md:inline">{audioEnabled ? 'SFX ON' : 'SFX OFF'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onOpenAI();
              }}
              data-cursor="ASK AI"
              className="h-9 px-3.5 rounded-full bg-[#6de4d4]/10 border border-[#6de4d4]/30 text-[#6de4d4] hover:bg-[#6de4d4]/20 text-[11px] font-mono tracking-wider uppercase flex items-center gap-1.5 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Aether AI</span>
            </button>

            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onOpenCommand();
              }}
              data-cursor="MENU"
              className="h-9 px-3.5 rounded-full bg-[#f4f0e8] text-[#060607] hover:bg-[#e5cfa8] text-[11px] font-mono font-semibold tracking-wider uppercase flex items-center gap-1.5 transition-all"
            >
              <Command className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">⌘K</span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Floating Spatial Bottom Glass Navigation Dock */}
      <motion.nav
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Primary section navigation"
        className="fixed bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-40 max-w-[96vw]"
      >
        <div className="flex items-center gap-0.5 sm:gap-1 p-1 sm:p-1.5 rounded-full bg-[#0b0b0e]/90 backdrop-blur-2xl border border-[#f4f0e8]/[0.12] shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
          {dockSections.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => audioEngine.playClick()}
                className={`relative px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-xs font-sans font-medium whitespace-nowrap transition-colors ${
                  isActive ? 'text-[#060607]' : 'text-[#9c978d] hover:text-[#f4f0e8]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeDockPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#f4f0e8] to-[#e5cfa8] -z-10"
                  />
                )}
                <span className={`font-mono text-[9px] mr-1.5 hidden md:inline ${isActive ? 'text-[#060607]/60' : 'text-[#615d56]'}`}>
                  {item.num}
                </span>
                <span className="sm:hidden">{item.shortLabel}</span>
                <span className="hidden sm:inline">{item.label}</span>
              </a>
            );
          })}
        </div>
      </motion.nav>
    </>
  );
};

export default Navbar;
