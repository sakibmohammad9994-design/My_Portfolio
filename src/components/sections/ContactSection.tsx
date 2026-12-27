import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Copy, Check, ArrowUpRight, Send, MapPin, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { audioEngine } from '../../utils/audioEngine';

const atelierEase = [0.16, 1, 0.3, 1] as const;

const INQUIRY_TYPES = [
  'Full-Time Engineering Role',
  'AI / RAG System Build',
  'Full-Stack Web Product',
  'Research & Consulting',
];

const ContactSection: React.FC = () => {
  const [selectedType, setSelectedType] = useState(INQUIRY_TYPES[0]);
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [localTime, setLocalTime] = useState('');

  useEffect(() => {
    const tick = () => {
      try {
        setLocalTime(
          new Intl.DateTimeFormat('en-US', {
            timeZone: 'Asia/Dhaka',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true,
          }).format(new Date())
        );
      } catch {
        setLocalTime('UTC+6');
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const copyValue = async (key: string, val: string) => {
    try {
      await navigator.clipboard?.writeText(val);
      audioEngine.playHarmonic();
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2400);
    } catch {
      // ignore
    }
  };

  const formattedSubject = `[${selectedType}] Inquiry from ${senderName.trim() || 'Portfolio Visitor'}`;
  const formattedBody = `Hi Sakib,\n\nInquiry Type: ${selectedType}\nFrom: ${
    senderName.trim() || 'A visitor from your portfolio'
  }\n\n${message.trim() || 'I saw your portfolio and would love to discuss an opportunity together.'}\n\nBest regards,`;

  const mailtoHref = `mailto:${PERSONAL_INFO.emailPrimary}?subject=${encodeURIComponent(
    formattedSubject
  )}&body=${encodeURIComponent(formattedBody)}`;

  return (
    <section
      id="contact"
      className="w-full py-28 sm:py-36 px-5 md:px-10 max-w-[1440px] mx-auto border-t border-[#f4f0e8]/[0.08] relative z-10"
    >
      {/* Masthead */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 mb-14 border-b border-[#f4f0e8]/[0.08]">
        <div>
          <p className="font-mono text-[11px] tracking-[0.26em] uppercase text-[#d8b982] mb-3">
            05 // DIRECT DISPATCH TERMINAL
          </p>
          <h2 className="font-serif text-[clamp(2.6rem,5.5vw,4.8rem)] leading-[0.95] tracking-[-0.03em] text-[#f4f0e8]">
            Let&apos;s architect something <span className="italic text-[#d8b982]">unforgettable.</span>
          </h2>
        </div>
        <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#0e0e12] border border-[#f4f0e8]/10 text-xs font-mono text-[#9c978d] w-fit">
          <span className="w-2 h-2 rounded-full bg-[#6de4d4] animate-pulse" />
          <span>CHITTAGONG ·</span>
          <span className="text-[#f4f0e8]">{localTime || 'UTC+6'}</span>
        </div>
      </div>

      {/* Main Dispatch Container with Subtle Nocturne Backdrop */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.9, ease: atelierEase }}
        className="relative rounded-[34px] overflow-hidden border border-[#d8b982]/25 bg-[#0b0b0f] shadow-[0_40px_110px_rgba(0,0,0,0.85)]"
      >
        {/* Atmospheric Soft-Blended Photo Backdrop */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={`${import.meta.env.BASE_URL}car-contact.jpg`}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-center opacity-[0.16] grayscale-[35%] scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#060607]/95 via-[#09090d]/85 to-[#060607]/95" />
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#d8b982]/10 blur-[120px]" />
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 p-7 sm:p-10 lg:p-14">
          {/* Left: Interactive Smart Brief Composer (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-[#6de4d4] mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>QUICK BRIEF COMPOSER</span>
              </div>

              {/* Inquiry Type Chips */}
              <div className="flex flex-wrap gap-2 mb-6">
                {INQUIRY_TYPES.map((type) => {
                  const active = selectedType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => {
                        audioEngine.playClick();
                        setSelectedType(type);
                      }}
                      className={`px-3.5 py-2 rounded-full text-xs font-sans transition-all border ${
                        active
                          ? 'bg-[#d8b982]/18 border-[#d8b982]/60 text-[#f2dab0]'
                          : 'bg-[#121218]/75 border-[#f4f0e8]/10 text-[#9c978d] hover:text-[#f4f0e8]'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block font-mono text-[10px] tracking-[0.18em] uppercase text-[#9c978d] mb-2">
                    YOUR NAME OR COMPANY
                  </label>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Alex from Vercel / Tech Founder"
                    className="w-full rounded-2xl bg-[#07070a]/90 border border-[#f4f0e8]/12 focus:border-[#d8b982]/60 px-4 py-3.5 text-sm text-[#f4f0e8] placeholder-[#615d56] outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] tracking-[0.18em] uppercase text-[#9c978d] mb-2">
                    PROJECT OR OPPORTUNITY BRIEF
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a quick note about the role, timeline, or system you want to build..."
                    className="w-full rounded-2xl bg-[#07070a]/90 border border-[#f4f0e8]/12 focus:border-[#d8b982]/60 px-4 py-3.5 text-sm text-[#f4f0e8] placeholder-[#615d56] outline-none resize-none transition-colors"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 mt-7">
              <a
                href={mailtoHref}
                onClick={() => audioEngine.playHarmonic()}
                data-cursor="SEND ↗"
                className="btn-gold-solid"
              >
                <Send className="w-4 h-4" />
                <span>Dispatch via Email</span>
              </a>

              <button
                type="button"
                onClick={() => copyValue('brief', `To: ${PERSONAL_INFO.emailPrimary}\nSubject: ${formattedSubject}\n\n${formattedBody}`)}
                data-cursor="COPY"
                className="btn-atelier-ghost"
              >
                {copiedKey === 'brief' ? (
                  <>
                    <Check className="w-4 h-4 text-[#6de4d4]" />
                    <span className="text-[#6de4d4]">Brief Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#d8b982]" />
                    <span>Copy Formatted Brief</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Direct Executive Channels (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4 justify-between lg:border-l lg:border-[#f4f0e8]/[0.08] lg:pl-10">
            <div className="space-y-4">
              {/* Primary Email Card */}
              <div className="p-5 rounded-2xl bg-[#101015]/85 border border-[#f4f0e8]/[0.09] hover:border-[#d8b982]/40 transition-colors">
                <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.18em] uppercase text-[#9c978d] mb-2">
                  <span>PRIMARY EMAIL</span>
                  <Mail className="w-3.5 h-3.5 text-[#d8b982]" />
                </div>
                <a
                  href={`mailto:${PERSONAL_INFO.emailPrimary}`}
                  className="font-sans font-medium text-base text-[#f4f0e8] hover:text-[#f2dab0] transition-colors break-all"
                >
                  {PERSONAL_INFO.emailPrimary}
                </a>
                <button
                  type="button"
                  onClick={() => copyValue('email', PERSONAL_INFO.emailPrimary)}
                  className="mt-3 flex items-center gap-1.5 text-[11px] font-mono text-[#d8b982] hover:text-[#f4f0e8] transition-colors"
                >
                  {copiedKey === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#6de4d4]" />
                      <span className="text-[#6de4d4]">COPIED TO CLIPBOARD</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>COPY ADDRESS</span>
                    </>
                  )}
                </button>
              </div>

              {/* Direct Phone / WhatsApp Card */}
              <div className="p-5 rounded-2xl bg-[#101015]/85 border border-[#f4f0e8]/[0.09] hover:border-[#d8b982]/40 transition-colors">
                <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.18em] uppercase text-[#9c978d] mb-2">
                  <span>PHONE &amp; WHATSAPP</span>
                  <Phone className="w-3.5 h-3.5 text-[#6de4d4]" />
                </div>
                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className="font-mono text-lg text-[#f4f0e8] hover:text-[#6de4d4] transition-colors"
                >
                  +88 {PERSONAL_INFO.phone}
                </a>
                <button
                  type="button"
                  onClick={() => copyValue('phone', PERSONAL_INFO.phone)}
                  className="mt-3 flex items-center gap-1.5 text-[11px] font-mono text-[#9c978d] hover:text-[#f4f0e8] transition-colors"
                >
                  {copiedKey === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#6de4d4]" />
                      <span className="text-[#6de4d4]">PHONE COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>COPY NUMBER</span>
                    </>
                  )}
                </button>
              </div>

              {/* Base & Profiles */}
              <div className="p-5 rounded-2xl bg-[#101015]/85 border border-[#f4f0e8]/[0.09]">
                <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.18em] uppercase text-[#9c978d] mb-3">
                  <span>BASE &amp; PROFILES</span>
                  <MapPin className="w-3.5 h-3.5 text-[#9c978d]" />
                </div>
                <p className="text-xs text-[#b7b1a6] mb-4">{PERSONAL_INFO.location}</p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { name: 'GitHub', url: 'https://github.com/sakibmohammad9994-design' },
                    { name: 'Kaggle', url: 'https://kaggle.com/' },
                    { name: 'X / Twitter', url: 'https://x.com/' },
                    { name: 'Instagram', url: 'https://instagram.com/' },
                  ].map((s) => (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#07070a] border border-[#f4f0e8]/[0.07] hover:border-[#d8b982]/40 text-xs text-[#ded8cc] hover:text-[#f2dab0] transition-colors"
                    >
                      <span>{s.name}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-60" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#615d56]">
              TYPICAL RESPONSE TIME: UNDER 12 HOURS (UTC+6)
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactSection;
