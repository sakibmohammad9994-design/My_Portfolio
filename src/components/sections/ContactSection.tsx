import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Mail, Phone, MessageSquare, Github, Linkedin, Copy, Check, ArrowUpRight, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

const customEase = [0.16, 1, 0.3, 1];

const ContactSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [localTime, setLocalTime] = useState('');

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
        setLocalTime(new Intl.DateTimeFormat('en-US', options).format(now));
      } catch (e) {
        setLocalTime('--:--:--');
      }
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(PERSONAL_INFO.emailPrimary);
      }
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch (e) {}
  };

  const handleCopyPhone = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(PERSONAL_INFO.phone);
      }
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2500);
    } catch (e) {}
  };

  return (
    <section id="contact" className="w-full py-28 px-6 md:px-12 max-w-[1360px] mx-auto border-t border-[var(--line)] relative z-10">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-20 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-xs text-[var(--mint)] tracking-widest uppercase">04 / DISPATCH &amp; CONNECT</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-normal text-[var(--paper)] tracking-tight">
            Initiate a <span className="italic text-[var(--paper-muted)] font-serif">Conversation</span>
          </h2>
        </div>
        <p className="font-mono text-xs text-[var(--paper-faint)] tracking-widest uppercase">
          CHITTAGONG // DIRECT CHANNELS
        </p>
      </div>

      {/* Main Grid: Statement on Left, Contact Cards on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column (6 cols): Big Headline & Intro */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <h3 className="font-serif text-3xl sm:text-5xl text-[var(--paper)] leading-[1.1] tracking-tight">
            Have a project in mind, or an engineering role to fill? <br />
            <span className="italic text-[var(--mint)] font-serif">Let's build something durable.</span>
          </h3>

          <p className="text-base sm:text-lg text-[var(--paper-muted)] font-sans leading-relaxed max-w-lg">
            Whether you are scaffolding a greenfield web application, integrating Gemini or RAG architectures, or looking for an adaptable full-stack engineer who writes clean, testable code — my inbox is open.
          </p>

          <div className="mt-6 p-5 rounded-2xl bg-[#111110] border border-[var(--line)] max-w-lg">
            <div className="flex items-center justify-between text-xs font-mono text-[var(--paper-muted)] mb-2">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
                <span>CHITTAGONG TIME NOW</span>
              </span>
              <span className="text-[var(--paper)] tabular-nums">{localTime}</span>
            </div>
            <p className="text-xs text-[var(--paper-faint)] font-sans">
              Emails typically answered within 12 hours. Direct WhatsApp / Phone available for quick correspondence.
            </p>
          </div>
        </div>

        {/* Right Column (6 cols): Contact Cards */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* Card 1: Primary Email */}
          <div className="craft-card rounded-2xl p-6 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-[var(--paper-faint)] uppercase">EMAIL</span>
                <Mail className="w-4 h-4 text-[var(--mint)]" />
              </div>
              <a 
                href={`mailto:${PERSONAL_INFO.emailPrimary}`}
                className="font-sans font-medium text-base text-[var(--paper)] group-hover:text-[var(--mint)] transition-colors break-all"
              >
                {PERSONAL_INFO.emailPrimary}
              </a>
              <p className="text-xs text-[var(--paper-muted)] font-sans mt-2">
                Official inquiries, roles, and project briefings.
              </p>
            </div>

            <button
              onClick={handleCopyEmail}
              className="mt-6 flex items-center justify-between pt-3 border-t border-[var(--line)] text-xs font-mono text-[var(--paper-muted)] hover:text-[var(--paper)] transition-colors cursor-pointer"
            >
              <span>{copiedEmail ? 'Copied to Clipboard!' : 'Copy Address'}</span>
              {copiedEmail ? <Check className="w-3.5 h-3.5 text-[#10b981]" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Card 2: Phone / WhatsApp */}
          <div className="craft-card rounded-2xl p-6 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-[var(--paper-faint)] uppercase">DIRECT PHONE / WHATSAPP</span>
                <Phone className="w-4 h-4 text-[var(--mint)]" />
              </div>
              <a 
                href={`tel:${PERSONAL_INFO.phone}`}
                className="font-sans font-medium text-base text-[var(--paper)] group-hover:text-[var(--mint)] transition-colors"
              >
                {PERSONAL_INFO.phone}
              </a>
              <p className="text-xs text-[var(--paper-muted)] font-sans mt-2">
                Call or message directly if typing an email is too slow.
              </p>
            </div>

            <button
              onClick={handleCopyPhone}
              className="mt-6 flex items-center justify-between pt-3 border-t border-[var(--line)] text-xs font-mono text-[var(--paper-muted)] hover:text-[var(--paper)] transition-colors cursor-pointer"
            >
              <span>{copiedPhone ? 'Copied to Clipboard!' : 'Copy Phone'}</span>
              {copiedPhone ? <Check className="w-3.5 h-3.5 text-[#10b981]" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Card 3: Academic Base */}
          <div className="craft-card rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-[var(--paper-faint)] uppercase">CAMPUS / BASE</span>
                <MapPin className="w-4 h-4 text-[var(--paper-muted)]" />
              </div>
              <h4 className="font-sans font-medium text-base text-[var(--paper)]">
                IIUC Campus &amp; Chittagong
              </h4>
              <p className="text-xs text-[var(--paper-muted)] font-sans mt-2">
                Kumira / Kalamia Bazar, Chittagong, Bangladesh.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-[var(--line)] text-xs font-mono text-[var(--paper-faint)]">
              UTC+6 TIMEZONE
            </div>
          </div>

          {/* Card 4: Code & Profiles */}
          <div className="craft-card rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-[var(--paper-faint)] uppercase">PROFILES</span>
                <Github className="w-4 h-4 text-[var(--paper-muted)]" />
              </div>
              <div className="space-y-2">
                <a 
                  href="https://github.com/sakibmohammad9994-design" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center justify-between text-xs font-sans text-[var(--paper)] hover:text-[var(--mint)] transition-colors"
                >
                  <span>GitHub Repositories</span>
                  <ArrowUpRight className="w-3 h-3 text-[var(--paper-muted)]" />
                </a>
                <a 
                  href="https://kaggle.com/" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center justify-between text-xs font-sans text-[var(--paper)] hover:text-[var(--mint)] transition-colors"
                >
                  <span>Kaggle Notebooks</span>
                  <ArrowUpRight className="w-3 h-3 text-[var(--paper-muted)]" />
                </a>
                <a 
                  href="https://x.com/" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center justify-between text-xs font-sans text-[var(--paper)] hover:text-[var(--mint)] transition-colors"
                >
                  <span>X / Twitter</span>
                  <ArrowUpRight className="w-3 h-3 text-[var(--paper-muted)]" />
                </a>
              </div>
            </div>
            <div className="mt-6 pt-3 border-t border-[var(--line)] text-xs font-mono text-[var(--paper-faint)]">
              ACTIVE COMMITS // 2026
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};

export default ContactSection;
