import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowDownRight, Copy, Check, Mail, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { audioEngine } from '../utils/audioEngine';
import { scrollToId } from '../utils/scroll';

interface ScrollyCanvasProps {
  onOpenAI: () => void;
}

const CHAPTERS = [
  { id: 0, label: 'Intro', target: 0 },
  { id: 1, label: 'Craft', target: 0.38 },
  { id: 2, label: 'AI', target: 0.66 },
  { id: 3, label: 'Ready', target: 0.94 },
];

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

// Smooth linear ramp returning 0..1 across [start, end]
const ramp = (p: number, start: number, end: number) =>
  clamp01((p - start) / (end - start));

// Smooth bell curve for a single story beat: fades in [inStart..inEnd], holds 1, fades out [outStart..outEnd]
const beatOpacity = (p: number, inStart: number, inEnd: number, outStart: number, outEnd: number) => {
  if (p <= inStart || p >= outEnd) return 0;
  if (p < inEnd) return ramp(p, inStart, inEnd);
  if (p > outStart) return 1 - ramp(p, outStart, outEnd);
  return 1;
};

const ScrollyCanvas: React.FC<ScrollyCanvasProps> = ({ onOpenAI }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rigRef = useRef<HTMLDivElement | null>(null);
  const img2Ref = useRef<HTMLImageElement | null>(null);
  const img3Ref = useRef<HTMLImageElement | null>(null);
  const railFillRef = useRef<HTMLDivElement | null>(null);

  const beat0Ref = useRef<HTMLDivElement | null>(null);
  const beat1Ref = useRef<HTMLDivElement | null>(null);
  const beat2Ref = useRef<HTMLDivElement | null>(null);
  const beat3Ref = useRef<HTMLDivElement | null>(null);

  const [activeBeat, setActiveBeat] = useState(0);
  const activeBeatRef = useRef(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let rafId = 0;
    let scheduled = false;

    const applyBeat = (el: HTMLDivElement | null, opacity: number, translateY: number) => {
      if (!el) return;
      const visible = opacity > 0.01;
      el.style.opacity = String(opacity);
      el.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
      el.style.visibility = visible ? 'visible' : 'hidden';
      el.style.pointerEvents = opacity > 0.45 ? 'auto' : 'none';
    };

    const update = () => {
      scheduled = false;
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const p = clamp01(-rect.top / scrollable);

      // 1. Crisp, tight crossfades between 3 full-res HD WebP frames so each beat shows 1 razor-sharp portrait (ZERO double-exposure!)
      const o2 = ramp(p, 0.22, 0.33);
      const o3 = ramp(p, 0.56, 0.68);
      if (img2Ref.current) img2Ref.current.style.opacity = String(o2);
      if (img3Ref.current) img3Ref.current.style.opacity = String(o3);

      // Subtle GPU dolly scale
      if (rigRef.current) {
        const scale = 1.0 + p * 0.06;
        rigRef.current.style.transform = `scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)`;
      }

      if (railFillRef.current) {
        railFillRef.current.style.transform = `scaleY(${p.toFixed(4)})`;
      }

      // 2. Non-overlapping story beats (guaranteed strictly mutually exclusive!)
      // Beat 0 (0.00 -> 0.20)
      const b0 = p <= 0.12 ? 1 : 1 - ramp(p, 0.12, 0.21);
      applyBeat(beat0Ref.current, b0, -ramp(p, 0, 0.21) * 44);

      // Beat 1 (0.25 -> 0.50)
      const b1 = beatOpacity(p, 0.24, 0.32, 0.44, 0.52);
      const y1 = p < 0.32 ? (1 - ramp(p, 0.24, 0.32)) * 32 : -ramp(p, 0.44, 0.52) * 32;
      applyBeat(beat1Ref.current, b1, y1);

      // Beat 2 (0.55 -> 0.78)
      const b2 = beatOpacity(p, 0.54, 0.62, 0.72, 0.80);
      const y2 = p < 0.62 ? (1 - ramp(p, 0.54, 0.62)) * 32 : -ramp(p, 0.72, 0.80) * 32;
      applyBeat(beat2Ref.current, b2, y2);

      // Beat 3 (0.83 -> 1.00)
      const b3 = ramp(p, 0.82, 0.90);
      const y3 = (1 - b3) * 32;
      applyBeat(beat3Ref.current, b3, y3);

      // Update indicator dot state ONLY when beat index changes (zero wasted React re-renders!)
      const nextBeat = p < 0.22 ? 0 : p < 0.53 ? 1 : p < 0.81 ? 2 : 3;
      if (nextBeat !== activeBeatRef.current) {
        activeBeatRef.current = nextBeat;
        setActiveBeat(nextBeat);
      }
    };

    const scheduleUpdate = () => {
      if (!scheduled) {
        scheduled = true;
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  const jumpToBeat = (progressFraction: number) => {
    const el = containerRef.current;
    if (!el) return;
    const scrollableDistance = Math.max(0, el.offsetHeight - window.innerHeight);
    const targetY = el.offsetTop + scrollableDistance * progressFraction;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PERSONAL_INFO.emailPrimary);
      } else {
        const ta = document.createElement('textarea');
        ta.value = PERSONAL_INFO.emailPrimary;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      audioEngine.playHarmonic();
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore
    }
  };

  const base = import.meta.env.BASE_URL;

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full h-[360vh] bg-[#09090d]"
      aria-label="Cinematic scrollytelling introduction"
    >
      {/* Sticky Full-Viewport GPU Stage */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#09090d]">
        {/* Pure GPU-Accelerated HD Portrait Rig (ZERO CPU canvas lag) */}
        <div
          ref={rigRef}
          className="absolute inset-0 w-full h-full will-change-transform origin-[50%_38%]"
        >
          {/* Frame 01: Looking heroically upward (0% scroll) */}
          <img
            src={`${base}sequence/hd_01.webp?v=2`}
            alt="Abdullah Al Sakib cinematic portrait looking upward"
            decoding="async"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover object-[50%_26%] sm:object-[50%_35%] select-none pointer-events-none"
          />

          {/* Frame 02: Crisp mid-turn (~38% scroll) */}
          <img
            ref={img2Ref}
            src={`${base}sequence/hd_02.webp?v=2`}
            alt=""
            aria-hidden="true"
            decoding="async"
            style={{ opacity: 0 }}
            className="absolute inset-0 w-full h-full object-cover object-[50%_26%] sm:object-[50%_35%] select-none pointer-events-none will-change-[opacity]"
          />

          {/* Frame 03: Locking direct eye contact straight into camera (~68%–100% scroll) */}
          <img
            ref={img3Ref}
            src={`${base}sequence/hd_03.webp?v=2`}
            alt=""
            aria-hidden="true"
            decoding="async"
            style={{ opacity: 0 }}
            className="absolute inset-0 w-full h-full object-cover object-[50%_26%] sm:object-[50%_35%] select-none pointer-events-none will-change-[opacity]"
          />
        </div>

        {/* Static Zero-Cost CSS Vignette (wide clear center so face stays bright & fair) & Seamless Bottom Blend */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 75% at 50% 40%, transparent 48%, rgba(9, 9, 13, 0.48) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[32%]"
          style={{
            background: 'linear-gradient(to bottom, rgba(9, 9, 13, 0) 0%, rgba(9, 9, 13, 0.96) 100%)',
          }}
        />

        {/* Right-Edge Interactive Chapter Scrubber */}
        <div className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3 pointer-events-auto">
          {CHAPTERS.map((ch) => {
            const isCurrent = activeBeat === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  jumpToBeat(ch.target);
                }}
                title={`Jump to ${ch.label}`}
                aria-label={`Jump to chapter ${ch.label}`}
                className="group flex items-center gap-2 py-0.5"
              >
                <span
                  className={`font-mono text-[9px] tracking-[0.18em] uppercase transition-opacity ${
                    isCurrent ? 'text-white opacity-100' : 'text-white/40 opacity-0 group-hover:opacity-100'
                  }`}
                >
                  {ch.label}
                </span>
                <span
                  className={`rounded-full transition-all ${
                    isCurrent
                      ? 'w-2.5 h-2.5 bg-[#ff5a1f] shadow-[0_0_10px_#ff5a1f]'
                      : 'w-1.5 h-1.5 bg-white/30 group-hover:bg-[#38bdf8]'
                  }`}
                />
              </button>
            );
          })}
          <div className="w-[2px] h-16 bg-white/10 rounded-full overflow-hidden mt-1">
            <div
              ref={railFillRef}
              style={{ transform: 'scaleY(0)', transformOrigin: 'top' }}
              className="w-full h-full bg-gradient-to-b from-[#38bdf8] via-white to-[#ff5a1f] will-change-transform"
            />
          </div>
        </div>

        {/* STORY BEATS OVERLAY — Mutually Exclusive Visibility, Zero Overlap */}
        <div className="absolute inset-0 z-20 pointer-events-none select-none overflow-hidden">
          {/* BEAT 0 — 0% SCROLL (Center Opening) */}
          <div
            ref={beat0Ref}
            className="absolute inset-0 flex flex-col items-center justify-end pb-12 sm:pb-16 px-5 text-center will-change-[transform,opacity]"
          >
            <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#09090d]/85 border border-white/15 text-[9.5px] sm:text-[11px] font-mono tracking-[0.15em] sm:tracking-[0.22em] uppercase text-white/90 whitespace-nowrap mb-4 shadow-xl">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff5a1f] animate-pulse flex-shrink-0" />
              <span>AVAILABLE FOR 2026 · FULL-STACK &amp; AI</span>
            </div>

            <h1 className="font-display font-extrabold text-[clamp(2.4rem,7vw,6rem)] leading-[0.95] tracking-[-0.04em]">
              <span className="living-aura living-aura--white">
                <span className="living-text glow-white-text">Abdullah Al</span>
              </span>{' '}
              <span className="living-aura living-aura--dual">
                <span className="living-text text-gradient-dual">Sakib.</span>
              </span>
            </h1>

            <p className="mt-3 text-sm sm:text-lg md:text-xl font-medium text-white/90 tracking-[-0.01em] max-w-xl glow-white-soft">
              Creative Developer &amp; Applied AI Systems Engineer.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  jumpToBeat(0.38);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.1] hover:bg-white/[0.18] border border-white/25 text-[11px] font-mono tracking-[0.2em] uppercase glow-white-soft transition-all active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.12)]"
              >
                <span>Scroll Story</span>
                <ArrowDown className="w-3.5 h-3.5 text-[#ff6a2b] animate-bounce" />
              </button>

              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  scrollToId('projects');
                }}
                className="flame-pill inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#ff6a2b] to-[#ea580c] hover:brightness-110 text-[11px] font-mono font-semibold tracking-[0.16em] uppercase text-white transition-all shadow-[0_0_24px_rgba(255,90,31,0.55)] active:scale-95"
              >
                <span>View Projects</span>
                <ArrowDownRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* BEAT 1 — ~38% SCROLL (Left Aligned) */}
          <div
            ref={beat1Ref}
            style={{ opacity: 0, visibility: 'hidden', pointerEvents: 'none' }}
            className="absolute inset-0 flex items-center justify-start px-5 sm:px-12 lg:px-20 max-w-[1440px] mx-auto will-change-[transform,opacity]"
          >
            <div className="max-w-md sm:max-w-lg rounded-3xl sm:rounded-none bg-[#09090d]/80 sm:bg-transparent p-6 sm:p-0 border border-white/10 sm:border-none">
              <p className="font-mono text-[11px] tracking-[0.24em] uppercase eyebrow-ember mb-3 flex items-center gap-2">
                <span className="w-5 h-px bg-[#ff6a2b] shadow-[0_0_10px_#ff5a1f]" />
                <span>01 // DIGITAL CRAFT</span>
              </p>
              <h2 className="font-display font-extrabold text-[clamp(2.2rem,5.2vw,4.5rem)] leading-[0.98] tracking-[-0.035em]">
                <span className="living-aura living-aura--white">
                  <span className="living-text glow-white-text">I build digital</span>
                </span>
                <br />
                <span className="living-aura living-aura--ember">
                  <span className="living-text text-gradient-ember">experiences.</span>
                </span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-white/85 leading-relaxed max-w-sm drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
                High-velocity React 19 interfaces, sub-100ms WebSocket arenas, and offline-first web
                applications engineered to feel effortless.
              </p>
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  scrollToId('projects');
                }}
                className="flame-pill mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#09090d]/85 border border-[#ff6a2b]/60 hover:bg-[#ff5a1f] text-xs font-mono uppercase tracking-wider glow-white-soft transition-all active:scale-95"
              >
                <span>See Live Apps</span>
                <ArrowDownRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* BEAT 2 — ~66% SCROLL (Right Aligned) */}
          <div
            ref={beat2Ref}
            style={{ opacity: 0, visibility: 'hidden', pointerEvents: 'none' }}
            className="absolute inset-0 flex items-center justify-end px-5 sm:px-12 lg:px-20 max-w-[1440px] mx-auto will-change-[transform,opacity]"
          >
            <div className="max-w-md sm:max-w-lg text-left sm:text-right rounded-3xl sm:rounded-none bg-[#09090d]/80 sm:bg-transparent p-6 sm:p-0 border border-white/10 sm:border-none">
              <p className="font-mono text-[11px] tracking-[0.24em] uppercase eyebrow-sapphire mb-3 flex items-center sm:justify-end gap-2">
                <span>02 // APPLIED INTELLIGENCE</span>
                <span className="w-5 h-px bg-[#38bdf8] shadow-[0_0_10px_#38bdf8]" />
              </p>
              <h2 className="font-display font-extrabold text-[clamp(2.2rem,5.2vw,4.5rem)] leading-[0.98] tracking-[-0.035em]">
                <span className="living-aura living-aura--white">
                  <span className="living-text glow-white-text">Bridging design</span>
                </span>
                <br />
                <span className="living-aura living-aura--sapphire">
                  <span className="living-text text-gradient-sapphire">and engineering.</span>
                </span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-white/85 leading-relaxed max-w-sm sm:ml-auto drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
                Google Gemini RAG architectures, PostgreSQL + pgvector semantic retrieval, and clean
                full-stack systems built from IIUC Chittagong for global teams.
              </p>
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  scrollToId('research');
                }}
                className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#09090d]/85 border border-[#38bdf8]/60 hover:bg-[#38bdf8] hover:text-[#09090d] text-xs font-mono uppercase tracking-wider text-[#bae6fd] shadow-[0_0_22px_rgba(56,189,248,0.35)] transition-all active:scale-95"
              >
                <span>Explore AI Stack</span>
                <ArrowDownRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* BEAT 3 — ~94% SCROLL (Direct Eye-Contact Climax) */}
          <div
            ref={beat3Ref}
            style={{ opacity: 0, visibility: 'hidden', pointerEvents: 'none' }}
            className="absolute inset-0 flex flex-col items-center justify-end pb-12 sm:pb-16 px-5 text-center will-change-[transform,opacity]"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#09090d]/85 border border-white/20 font-mono text-[10px] sm:text-[11px] tracking-[0.22em] uppercase eyebrow-ember mb-4 shadow-[0_0_20px_rgba(255,90,31,0.22)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] shadow-[0_0_8px_#38bdf8] animate-pulse" />
              <span>03 // READY TO SHIP</span>
            </div>

            <h2 className="font-display font-extrabold text-[clamp(2.1rem,5.5vw,4.6rem)] leading-[0.96] tracking-[-0.035em]">
              <span className="living-aura living-aura--white">
                <span className="living-text glow-white-text">Turning bold ideas</span>
              </span>{' '}
              <span className="living-aura living-aura--dual">
                <span className="living-text text-gradient-dual">into reality.</span>
              </span>
            </h2>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  scrollToId('projects');
                }}
                className="btn-cinema-ember group"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-cinema-glass group"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#38bdf8]" />
                    <span className="text-[#38bdf8]">Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Mail className="w-4 h-4 text-[#fb923c]" />
                    <span>{PERSONAL_INFO.emailPrimary}</span>
                    <Copy className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onOpenAI();
                }}
                className="btn-cinema-glass border-[#38bdf8]/40 text-[#bae6fd] hover:border-[#38bdf8]"
              >
                <Sparkles className="w-4 h-4 text-[#38bdf8]" />
                <span>Ask Aether AI</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScrollyCanvas;
