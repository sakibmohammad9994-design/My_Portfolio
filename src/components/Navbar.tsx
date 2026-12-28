import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Command, Volume2, VolumeX, Sparkles, Menu, X } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';
import { scrollToId } from '../utils/scroll';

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
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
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
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    audioEngine.playClick();
    setMobileOpen(false);
    scrollToId(id);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-4 md:px-8 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto max-w-[1380px] flex items-center justify-between gap-3 rounded-full px-4 sm:px-6 py-2.5 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#09090d]/92 backdrop-blur-md border border-white/14 shadow-[0_12px_36px_rgba(0,0,0,0.6)]'
            : 'bg-[#09090d]/65 backdrop-blur-md border border-white/[0.08]'
        }`}
      >
        {/* Brand with Boundary-Free Ambient Glow & Crisp Letters */}
        <a
          href="#hero"
          onClick={(e) => handleNav(e, 'hero')}
          className="flex items-center gap-2.5 group relative"
        >
          <span className="relative inline-flex items-center justify-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-5 -z-10 animate-mist-breathe"
              style={{
                background:
                  'radial-gradient(closest-side at 42% 46%, rgba(56,189,248,0.28) 0%, rgba(56,189,248,0.08) 45%, rgba(56,189,248,0) 100%), radial-gradient(closest-side at 62% 58%, rgba(255,96,32,0.3) 0%, rgba(255,96,32,0.08) 45%, rgba(255,96,32,0) 100%)',
              }}
            />
            <span className="relative z-10 w-8 h-8 rounded-full bg-gradient-to-br from-[#38bdf8]/25 via-[#0d1018]/95 to-[#ff5a1f]/30 border border-white/25 flex items-center justify-center font-display font-extrabold text-sm text-white group-hover:scale-105 group-hover:border-[#ff5a1f]/75 transition-all">
              S
            </span>
          </span>
          <span className="font-display font-bold text-base tracking-[-0.03em] text-white inline-flex items-baseline">
            {'Sakib'.split('').map((c, i) => (
              <span
                key={i}
                className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5"
                style={{ transitionDelay: `${i * 25}ms` }}
              >
                {c}
              </span>
            ))}
            <span className="text-[#ff6a2b] inline-block transition-transform duration-300 group-hover:scale-125">
              .
            </span>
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
                onClick={(e) => handleNav(e, link.id)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  active ? 'text-white bg-white/12 border border-white/15' : 'text-white/65 hover:text-white border border-transparent'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <div className="hidden xl:flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 font-mono text-[10px] text-white/70">
            <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] animate-pulse" />
            <span>CTG {timeString || 'UTC+6'}</span>
          </div>

          <button
            type="button"
            onClick={onToggleAudio}
            aria-label={audioEnabled ? 'Mute sound' : 'Enable sound'}
            className={`h-8 px-2.5 rounded-full border text-[10px] font-mono uppercase tracking-wider flex items-center gap-1.5 transition-colors active:scale-95 ${
              audioEnabled
                ? 'bg-[#ff5a1f]/20 border-[#ff5a1f]/55 text-[#fdba74]'
                : 'bg-white/[0.05] border-white/12 text-white/70 hover:text-white'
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
            className="h-8 px-3 rounded-full bg-[#38bdf8]/15 border border-[#38bdf8]/40 text-[#bae6fd] hover:bg-[#38bdf8]/25 text-[10px] font-mono uppercase tracking-wider flex items-center gap-1.5 transition-colors active:scale-95"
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
            className="h-8 px-3 rounded-full bg-white text-[#09090d] hover:bg-white/90 text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors active:scale-95"
          >
            <Command className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">⌘K</span>
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setMobileOpen((prev) => !prev);
            }}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
            className="md:hidden h-8 w-8 rounded-full bg-white/[0.08] border border-white/15 flex items-center justify-center text-white active:scale-95"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-auto md:hidden mx-auto mt-2.5 max-w-sm rounded-3xl bg-[#0d1018]/98 border border-white/15 p-3 shadow-2xl flex flex-col gap-1"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNav(e, link.id)}
                className={`px-4 py-3 rounded-2xl text-sm font-medium transition-colors ${
                  activeSection === link.id
                    ? 'bg-[#ff5a1f]/18 text-white border border-[#ff5a1f]/35'
                    : 'text-white/85 hover:bg-white/10 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
