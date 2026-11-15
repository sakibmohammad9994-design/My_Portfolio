import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, Heart, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const customEase = [0.16, 1, 0.3, 1];

const Footer: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [time, setTime] = useState('');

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
        setTime(new Intl.DateTimeFormat('en-US', options).format(now));
      } catch (e) {
        setTime('--:--:--');
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const letters = "SAKIB.".split("");

  return (
    <footer className="w-full relative overflow-hidden bg-[#070706] pt-28 pb-12 mt-20 border-t border-[var(--line)]">
      
      {/* Background Soft Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[var(--mint)]/5 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-[1360px] mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center">
        
        {/* Availability Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: customEase }}
          className="flex items-center gap-2.5 border border-[var(--line)] bg-[#111110] rounded-full px-4 py-2 mb-16 text-xs font-mono text-[var(--paper-muted)]"
        >
          <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
          <span>AVAILABLE FOR 2026 SOFTWARE ENGINEERING ROLES</span>
        </motion.div>

        {/* Monumental Sign-off Text */}
        <div className="flex overflow-hidden mb-16 select-none">
          {letters.map((letter, index) => (
            <motion.span
              key={index}
              initial={{ y: "100%", opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 1.1, 
                delay: index * 0.07, 
                ease: customEase 
              }}
              className={`text-[clamp(4.5rem,16vw,12rem)] font-serif font-normal tracking-[-0.04em] leading-[0.8] ${
                letter === '.' ? 'text-[var(--mint)]' : 'text-transparent bg-clip-text bg-gradient-to-b from-[var(--paper)] via-[var(--paper-muted)]/40 to-transparent'
              }`}
            >
              {letter}
            </motion.span>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="w-full pt-8 border-t border-[var(--line)] flex flex-col sm:flex-row items-center justify-between gap-6 text-xs font-mono text-[var(--paper-muted)]">
          
          <div className="flex items-center gap-3">
            <span>CHITTAGONG, BANGLADESH</span>
            <span>·</span>
            <span className="tabular-nums text-[var(--paper)]">{time || 'UTC+6'}</span>
          </div>

          <p className="text-center sm:text-left text-[var(--paper-faint)]">
            Built with React 19, TypeScript &amp; Architectural Craft. © {new Date().getFullYear()}
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-[var(--paper-muted)] hover:text-[var(--paper)] transition-colors p-2 rounded-full hover:bg-[#141412] cursor-pointer"
            aria-label="Scroll to top"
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
