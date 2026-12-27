import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Command, Volume2, VolumeX, Sparkles, Menu, X } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface NavbarProps {
  onOpenCommand: () => void;
  onOpenAI: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
}

const navLinks = [
  { id: 'hero', label: 'Story' },
  { id: 'projects', label: 'Work' },
  { id: 'research', label: 'AI & Stack' },
  { id: 'ledger', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

const Navbar: React.FC<NavbarProps> = ({
  onOpenCommand,
  onOpenAI,
  audioEnabled,
  onToggleAudio,
}) => {
  const [timeString, setTimeString] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      try {
        setTimeString(
          new Intl.DateTimeFormat('en-US', {
            timeZone: 'Asia/Dhaka',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          }).format(new Date())
        );
      } catch {
        setTimeString('UTC+6');
      }
    };
    updateTime();
    const timer = setInterval(updateTime, 15000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      let current = 'hero';
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4) {
            current = link.id;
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
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 pt-4"
    >
      <div
        className={`mx-auto max-w-[1380px] flex items-center justify-between gap-4 rounded-full px-4 sm:px-6 py-2.5 transition-all duration-500 ${
          scrolled
            ? 'bg-[#09090d]/80 backdrop-blur-2xl border border-white/12 shadow-[0_16px_50px_rgba(0,0,0,0.65)]'
            : 'bg-[#09090d]/35 backdrop-blur-md border border-white/[0.07]'
        }`}
      >
        {/* Brand */}
        <a
          href="#hero"
          onClick={() => audioEngine.playClick()}
          className="flex items-center gap-2.5 group"
        >
          <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#38bdf8]/20 to-[#ff5a1f]/25 border border-white/15 flex items-center justify-center font-display font-extrabold text-sm text-white group-hover:border-[#ff5a1f]/60 transition-colors">
            S
          </span>
          <span className="font-display font-bold text-base tracking-[-0.03em] text-white">
            Sakib<span className="text-[#ff5a1f]">.</span>
          </span>
        </a>

        {/* Center Desktop Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => audioEngine.playClick()}
                className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  active ? 'text-white' : 'text-white/60 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="scrollyNavPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-white/10 border border-white/15 -z-10"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <div className="hidden xl:flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 font-mono text-[10px] text-white/65">
            <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] animate-pulse" />
            <span>CTG {timeString || 'UTC+6'}</span>
          </div>

          <button
            type="button"
            onClick={onToggleAudio}
            aria-label={audioEnabled ? 'Mute sound' : 'Enable sound'}
            className={`h-8 px-2.5 rounded-full border text-[10px] font-mono uppercase tracking-wider flex items-center gap-1.5 transition-all ${
              audioEnabled
                ? 'bg-[#ff5a1f]/15 border-[#ff5a1f]/50 text-[#fdba74]'
                : 'bg-white/[0.04] border-white/10 text-white/60 hover:text-white'
            }`}
          >
            {audioEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span className="hidden lg:inline">{audioEnabled ? 'SFX' : 'MUTE'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              onOpenAI();
            }}
            className="h-8 px-3 rounded-full bg-[#38bdf8]/12 border border-[#38bdf8]/35 text-[#bae6fd] hover:bg-[#38bdf8]/22 text-[10px] font-mono uppercase tracking-wider flex items-center gap-1.5 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#38bdf8]" />
            <span className="hidden sm:inline">Aether AI</span>
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              onOpenCommand();
            }}
            aria-label="Open quick command palette"
            className="h-8 px-3 rounded-full bg-white text-[#09090d] hover:bg-white/90 text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all"
          >
            <Command className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">⌘K</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            className="md:hidden h-8 w-8 rounded-full bg-white/[0.06] border border-white/12 flex items-center justify-center text-white/80"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="md:hidden mx-auto mt-2.5 max-w-sm rounded-3xl bg-[#0d0f17]/95 backdrop-blur-2xl border border-white/12 p-4 shadow-2xl flex flex-col gap-1"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => {
                  audioEngine.playClick();
                  setMobileOpen(false);
                }}
                className="px-4 py-2.5 rounded-2xl text-sm font-medium text-white/85 hover:bg-white/10 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
