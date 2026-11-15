import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const navLinks = [
  { name: 'Identity', href: '#about', index: '01' },
  { name: 'Selected Work', href: '#projects', index: '02' },
  { name: 'Stack', href: '#skills', index: '03' },
  { name: 'Dispatch', href: '#contact', index: '04' }
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [timeString, setTimeString] = useState('');

  // Live Bangladesh (UTC+6) Clock
  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const options: Intl.DateTimeFormatOptions = {
          timeZone: 'Asia/Dhaka',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true
        };
        setTimeString(new Intl.DateTimeFormat('en-US', options).format(now));
      } catch (e) {
        setTimeString('--:--:--');
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 pt-4 pb-3"
    >
      <div 
        className={`mx-auto max-w-[1360px] flex items-center justify-between transition-all duration-500 rounded-full px-5 md:px-7 py-3 ${
          scrolled 
            ? 'bg-[#121210]/80 backdrop-blur-xl border border-[var(--line)] shadow-[0_12px_40px_rgba(0,0,0,0.45)]' 
            : 'bg-[#121210]/40 backdrop-blur-md border border-[var(--line)]'
        }`}
      >
        {/* Brand / Monogram */}
        <a href="#hero" className="flex items-center gap-3 group">
          <span className="font-serif text-xl md:text-2xl font-normal tracking-tight text-[var(--paper)] group-hover:text-[var(--mint)] transition-colors">
            Sakib<span className="text-[var(--mint)] italic">.</span>
          </span>
          <span className="hidden sm:inline-block font-mono text-[11px] text-[var(--paper-muted)] tracking-widest uppercase border-l border-[var(--line)] pl-3">
            IIUC · Final Year
          </span>
        </a>

        {/* Center Editorial Links */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[13px] font-sans font-medium text-[var(--paper-muted)] hover:text-[var(--paper)] transition-colors flex items-center gap-1.5"
            >
              <span className="font-mono text-[10px] text-[var(--paper-faint)]">{link.index}</span>
              {link.name}
            </a>
          ))}
        </div>

        {/* Right Status Pill & CTA */}
        <div className="flex items-center gap-4">
          {/* Live Bangladesh Time Pill */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--ink)]/60 border border-[var(--line)] text-xs font-mono text-[var(--paper-muted)]">
            <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
            <span className="text-[11px] tabular-nums text-[var(--paper)]">{timeString || 'Dhaka UTC+6'}</span>
            <span className="text-[10px] text-[var(--paper-faint)]">UTC+6</span>
          </div>

          <a 
            href="#contact" 
            className="hidden sm:inline-flex items-center gap-2 text-xs font-medium font-sans px-4 py-2 rounded-full bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--paper-2)] transition-all hover:scale-105 active:scale-95"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Connect</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[var(--paper-muted)] hover:text-[var(--paper)]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="md:hidden mx-auto mt-3 max-w-sm rounded-2xl bg-[#121210]/95 backdrop-blur-2xl border border-[var(--line)] p-6 shadow-2xl flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between text-base font-sans text-[var(--paper)] hover:text-[var(--mint)] py-2 border-b border-[var(--line)]"
              >
                <span>{link.name}</span>
                <span className="font-mono text-xs text-[var(--paper-muted)]">{link.index}</span>
              </a>
            ))}
            
            <div className="pt-2 flex items-center justify-between text-xs font-mono text-[var(--paper-muted)]">
              <span>Chittagong, BD</span>
              <span className="tabular-nums text-[var(--paper)]">{timeString}</span>
            </div>

            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 w-full text-center py-3 rounded-full bg-[var(--paper)] text-[var(--ink)] font-semibold text-sm"
            >
              Get in Touch
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
