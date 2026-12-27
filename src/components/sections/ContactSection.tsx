import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Copy, Check, ArrowUpRight, Send, MapPin, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { audioEngine } from '../../utils/audioEngine';

const cinemaEase = [0.16, 1, 0.3, 1] as const;

const INQUIRY_TYPES = [
  'Full-Time Role',
  'AI / RAG System',
  'Full-Stack Web App',
  'Research / Consulting',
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
  }\n\n${message.trim() || 'I saw your scrollytelling portfolio and would love to connect about working together.'}\n\nBest regards,`;

  const mailtoHref = `mailto:${PERSONAL_INFO.emailPrimary}?subject=${encodeURIComponent(
    formattedSubject
  )}&body=${encodeURIComponent(formattedBody)}`;

  return (
    <section
      id="contact"
      className="w-full py-28 sm:py-36 px-5 md:px-10 max-w-[1380px] mx-auto border-t border-white/[0.07] relative z-10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 mb-14 border-b border-white/[0.08]">
        <div>
          <p className="font-mono text-[11px] tracking-[0.26em] uppercase text-[#38bdf8] mb-3">
            04 // DIRECT DISPATCH
          </p>
          <h2 className="font-display font-extrabold text-[clamp(2.3rem,5vw,4.4rem)] leading-[0.98] tracking-[-0.035em] text-white">
            Let&apos;s build something <span className="text-gradient-ember">extraordinary.</span>
          </h2>
        </div>
        <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-white/65 w-fit whitespace-nowrap flex-shrink-0">
          <span className="w-2 h-2 rounded-full bg-[#38bdf8] animate-pulse" />
          <span>CHITTAGONG ·</span>
          <span className="text-white">{localTime || 'UTC+6'}</span>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.75, ease: cinemaEase }}
        className="scrolly-glass rounded-[32px] overflow-hidden relative"
      >
        {/* Dual-tone Atmospheric Glows */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#1d4ed8]/18 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#ff5a1f]/18 blur-[120px]" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 p-7 sm:p-10 lg:p-14">
          {/* Smart Brief Composer */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-[#fb923c] mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>QUICK BRIEF COMPOSER</span>
              </div>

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
                      className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all border ${
                        active
                          ? 'bg-[#ff5a1f]/18 border-[#ff5a1f]/60 text-white'
                          : 'bg-white/[0.04] border-white/10 text-white/65 hover:text-white'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block font-mono text-[10px] tracking-[0.18em] uppercase text-white/55 mb-2">
                    YOUR NAME OR COMPANY
                  </label>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Sarah from Vercel / Startup Founder"
                    className="w-full rounded-2xl bg-[#09090d]/85 border border-white/12 focus:border-[#38bdf8]/65 px-4 py-3.5 text-sm text-white placeholder-white/35 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] tracking-[0.18em] uppercase text-white/55 mb-2">
                    PROJECT OR OPPORTUNITY BRIEF
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the role, timeline, or system you're planning to ship..."
                    className="w-full rounded-2xl bg-[#09090d]/85 border border-white/12 focus:border-[#ff5a1f]/65 px-4 py-3.5 text-sm text-white placeholder-white/35 outline-none resize-none transition-colors"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 mt-7">
              <a
                href={mailtoHref}
                onClick={() => audioEngine.playHarmonic()}
                className="btn-cinema-ember"
              >
                <Send className="w-4 h-4" />
                <span>Dispatch via Email</span>
              </a>

              <button
                type="button"
                onClick={() =>
                  copyValue(
                    'brief',
                    `To: ${PERSONAL_INFO.emailPrimary}\nSubject: ${formattedSubject}\n\n${formattedBody}`
                  )
                }
                className="btn-cinema-glass"
              >
                {copiedKey === 'brief' ? (
                  <>
                    <Check className="w-4 h-4 text-[#38bdf8]" />
                    <span className="text-[#38bdf8]">Brief Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#fb923c]" />
                    <span>Copy Formatted Brief</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Direct Channels */}
          <div className="lg:col-span-5 flex flex-col gap-4 justify-between lg:border-l lg:border-white/[0.08] lg:pl-10">
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-[#09090d]/70 border border-white/[0.09] hover:border-[#ff5a1f]/40 transition-colors">
                <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.18em] uppercase text-white/50 mb-2">
                  <span>PRIMARY EMAIL</span>
                  <Mail className="w-3.5 h-3.5 text-[#ff5a1f]" />
                </div>
                <a
                  href={`mailto:${PERSONAL_INFO.emailPrimary}`}
                  className="font-medium text-base text-white hover:text-[#fdba74] transition-colors break-all"
                >
                  {PERSONAL_INFO.emailPrimary}
                </a>
                <button
                  type="button"
                  onClick={() => copyValue('email', PERSONAL_INFO.emailPrimary)}
                  className="mt-3 flex items-center gap-1.5 text-[11px] font-mono text-[#fb923c] hover:text-white transition-colors"
                >
                  {copiedKey === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#38bdf8]" />
                      <span className="text-[#38bdf8]">COPIED TO CLIPBOARD</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>COPY ADDRESS</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-5 rounded-2xl bg-[#09090d]/70 border border-white/[0.09] hover:border-[#38bdf8]/40 transition-colors">
                <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.18em] uppercase text-white/50 mb-2">
                  <span>PHONE &amp; WHATSAPP</span>
                  <Phone className="w-3.5 h-3.5 text-[#38bdf8]" />
                </div>
                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className="font-mono text-lg text-white hover:text-[#38bdf8] transition-colors"
                >
                  +88 {PERSONAL_INFO.phone}
                </a>
                <button
                  type="button"
                  onClick={() => copyValue('phone', PERSONAL_INFO.phone)}
                  className="mt-3 flex items-center gap-1.5 text-[11px] font-mono text-white/60 hover:text-white transition-colors"
                >
                  {copiedKey === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#38bdf8]" />
                      <span className="text-[#38bdf8]">PHONE COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>COPY NUMBER</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-5 rounded-2xl bg-[#09090d]/70 border border-white/[0.09]">
                <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.18em] uppercase text-white/50 mb-3">
                  <span>BASE &amp; PROFILES</span>
                  <MapPin className="w-3.5 h-3.5 text-white/50" />
                </div>
                <p className="text-xs text-white/65 mb-4">{PERSONAL_INFO.location}</p>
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
                      className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.07] hover:border-[#38bdf8]/45 text-xs text-white/80 hover:text-white transition-colors"
                    >
                      <span>{s.name}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-60" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/40">
              TYPICAL RESPONSE TIME: UNDER 12 HOURS (UTC+6)
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactSection;
