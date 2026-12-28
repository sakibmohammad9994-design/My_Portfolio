import React, { useState, useEffect } from 'react';
import { Mail, Phone, Copy, Check, ArrowUpRight, Send, MapPin, Sparkles, MessageCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { audioEngine } from '../../utils/audioEngine';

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
  const [dispatched, setDispatched] = useState(false);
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
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(val);
      } else {
        const ta = document.createElement('textarea');
        ta.value = val;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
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
  }\n\n${message.trim() || 'I saw your portfolio and would love to discuss working together.'}\n\nBest regards,`;

  const mailtoHref = `mailto:${PERSONAL_INFO.emailPrimary}?subject=${encodeURIComponent(
    formattedSubject
  )}&body=${encodeURIComponent(formattedBody)}`;

  const whatsappHref = `https://wa.me/88${PERSONAL_INFO.phone}?text=${encodeURIComponent(
    `${formattedSubject}\n\n${formattedBody}`
  )}`;

  return (
    <section
      id="contact"
      className="w-full py-24 sm:py-32 px-5 md:px-10 max-w-[1380px] mx-auto border-t border-white/[0.07] relative z-10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 mb-14 border-b border-white/[0.08]">
        <div>
          <p className="font-mono text-[11px] tracking-[0.26em] uppercase eyebrow-sapphire mb-3">
            04 // DIRECT DISPATCH
          </p>
          <h2 className="font-display font-extrabold text-[clamp(2.3rem,5vw,4.4rem)] leading-[0.98] tracking-[-0.035em]">
            <span className="living-aura living-aura--white">
              <span className="living-text glow-white-text">Let&apos;s build something</span>
            </span>{' '}
            <span className="living-aura living-aura--ember">
              <span className="living-text text-gradient-ember">extraordinary.</span>
            </span>
          </h2>
        </div>
        <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.05] border border-white/12 text-xs font-mono text-white/70 w-fit whitespace-nowrap flex-shrink-0">
          <span className="w-2 h-2 rounded-full bg-[#38bdf8] animate-pulse" />
          <span>CHITTAGONG ·</span>
          <span className="text-white">{localTime || 'UTC+6'}</span>
        </div>
      </div>

      <div
        className="scrolly-glass rounded-[32px] overflow-hidden relative"
        style={{
          background:
            'radial-gradient(500px circle at 5% 5%, rgba(29,78,216,0.14), transparent 60%), radial-gradient(500px circle at 95% 95%, rgba(255,90,31,0.14), transparent 60%), linear-gradient(155deg, rgba(18,21,31,0.96), rgba(10,12,18,0.98))',
        }}
      >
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
                      className={`px-3.5 py-2 rounded-full text-xs font-medium transition-colors border active:scale-95 ${
                        active
                          ? 'bg-[#ff5a1f]/20 border-[#ff5a1f]/65 text-white'
                          : 'bg-white/[0.05] border-white/12 text-white/70 hover:text-white'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block font-mono text-[10px] tracking-[0.18em] uppercase text-white/60 mb-2">
                    YOUR NAME OR COMPANY
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Sarah from Vercel / Startup Founder"
                    className="w-full rounded-2xl bg-[#09090d]/90 border border-white/14 focus:border-[#38bdf8]/70 px-4 py-3.5 text-sm text-white placeholder-white/35 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-brief" className="block font-mono text-[10px] tracking-[0.18em] uppercase text-white/60 mb-2">
                    PROJECT OR OPPORTUNITY BRIEF
                  </label>
                  <textarea
                    id="contact-brief"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the role, timeline, or system you're planning to ship..."
                    className="w-full rounded-2xl bg-[#09090d]/90 border border-white/14 focus:border-[#ff5a1f]/70 px-4 py-3.5 text-sm text-white placeholder-white/35 outline-none resize-none transition-colors"
                  />
                </div>
              </div>
            </div>

            <div className="mt-7 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={mailtoHref}
                  onClick={() => {
                    audioEngine.playHarmonic();
                    setDispatched(true);
                  }}
                  className="btn-cinema-ember"
                >
                  <Send className="w-4 h-4" />
                  <span>Dispatch via Email</span>
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => audioEngine.playClick()}
                  className="btn-cinema-glass border-[#38bdf8]/35 text-[#bae6fd] hover:border-[#38bdf8]"
                >
                  <MessageCircle className="w-4 h-4 text-[#38bdf8]" />
                  <span>Send on WhatsApp</span>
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
                      <span>Copy Brief</span>
                    </>
                  )}
                </button>
              </div>

              {dispatched && (
                <p className="text-xs font-mono text-[#38bdf8] bg-[#38bdf8]/10 border border-[#38bdf8]/25 rounded-xl px-3.5 py-2">
                  ✓ Triggered your email app for {PERSONAL_INFO.emailPrimary}. No mail app? Tap &ldquo;Send on WhatsApp&rdquo; or &ldquo;Copy Brief&rdquo;.
                </p>
              )}
            </div>
          </div>

          {/* Direct Channels — 100% Real Working Actions */}
          <div className="lg:col-span-5 flex flex-col gap-4 justify-between lg:border-l lg:border-white/[0.08] lg:pl-10">
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-[#09090d]/80 border border-white/[0.1] hover:border-[#ff5a1f]/45 transition-colors">
                <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.18em] uppercase text-white/55 mb-2">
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
                  className="mt-3 flex items-center gap-1.5 text-[11px] font-mono text-[#fb923c] hover:text-white transition-colors active:scale-95"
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

              <div className="p-5 rounded-2xl bg-[#09090d]/80 border border-white/[0.1] hover:border-[#38bdf8]/45 transition-colors">
                <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.18em] uppercase text-white/55 mb-2">
                  <span>PHONE &amp; WHATSAPP</span>
                  <Phone className="w-3.5 h-3.5 text-[#38bdf8]" />
                </div>
                <a
                  href={`tel:+88${PERSONAL_INFO.phone}`}
                  className="font-mono text-lg text-white hover:text-[#38bdf8] transition-colors"
                >
                  +88 {PERSONAL_INFO.phone}
                </a>
                <div className="mt-3 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => copyValue('phone', `+88${PERSONAL_INFO.phone}`)}
                    className="flex items-center gap-1.5 text-[11px] font-mono text-white/70 hover:text-white transition-colors active:scale-95"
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
                  <a
                    href={`https://wa.me/88${PERSONAL_INFO.phone}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] font-mono text-[#38bdf8] hover:text-white transition-colors"
                  >
                    WHATSAPP ↗
                  </a>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#09090d]/80 border border-white/[0.1]">
                <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.18em] uppercase text-white/55 mb-3">
                  <span>DIRECT LINKS</span>
                  <MapPin className="w-3.5 h-3.5 text-white/55" />
                </div>
                <p className="text-xs text-white/70 mb-4">{PERSONAL_INFO.location}</p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { name: 'GitHub', url: 'https://github.com/sakibmohammad9994-design', external: true },
                    { name: 'WhatsApp', url: `https://wa.me/88${PERSONAL_INFO.phone}`, external: true },
                    { name: 'Email Me', url: `mailto:${PERSONAL_INFO.emailPrimary}`, external: false },
                    { name: 'Call Direct', url: `tel:+88${PERSONAL_INFO.phone}`, external: false },
                  ].map((s) => (
                    <a
                      key={s.name}
                      href={s.url}
                      target={s.external ? '_blank' : undefined}
                      rel={s.external ? 'noreferrer' : undefined}
                      onClick={() => audioEngine.playClick()}
                      className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.08] hover:border-[#38bdf8]/50 text-xs text-white/85 hover:text-white transition-colors"
                    >
                      <span>{s.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-65" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/45">
              TYPICAL RESPONSE TIME: UNDER 12 HOURS (UTC+6)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
