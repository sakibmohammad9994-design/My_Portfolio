import React, { useRef } from 'react';

export type GlowTone = 'white' | 'ember' | 'sapphire' | 'dual';

interface MagneticWordProps {
  word: string;
  tone: GlowTone;
  perLetter?: boolean;
  className?: string;
}

const toneTextClass: Record<GlowTone, string> = {
  white: 'crisp-white-text',
  ember: 'crisp-gradient-ember',
  sapphire: 'crisp-gradient-sapphire',
  dual: 'crisp-gradient-dual',
};

const toneFogGradient: Record<GlowTone, string> = {
  white:
    'radial-gradient(closest-side at 50% 52%, rgba(255,255,255,0.22) 0%, rgba(215,236,255,0.11) 34%, rgba(200,226,255,0.035) 64%, rgba(255,255,255,0) 100%)',
  ember:
    'radial-gradient(closest-side at 50% 52%, rgba(255,104,36,0.34) 0%, rgba(251,146,60,0.16) 34%, rgba(234,88,12,0.05) 64%, rgba(255,90,31,0) 100%)',
  sapphire:
    'radial-gradient(closest-side at 50% 52%, rgba(56,189,248,0.30) 0%, rgba(37,99,235,0.14) 34%, rgba(56,189,248,0.04) 64%, rgba(56,189,248,0) 100%)',
  dual:
    'radial-gradient(closest-side at 36% 52%, rgba(56,189,248,0.28) 0%, rgba(56,189,248,0.08) 44%, rgba(56,189,248,0) 100%), radial-gradient(closest-side at 66% 52%, rgba(255,102,34,0.32) 0%, rgba(255,102,34,0.10) 44%, rgba(255,102,34,0) 100%)',
};

// Individual magnetic word (or letter) that gently floats toward the cursor with silky physics
const MagneticItem: React.FC<{
  children: React.ReactNode;
  className?: string;
  strength?: number;
}> = ({ children, className = '', strength = 10 }) => {
  const ref = useRef<HTMLSpanElement | null>(null);

  const onMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const relY = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    const tx = relX * strength;
    const ty = relY * strength - 3;
    el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(1.035)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'translate3d(0px, 0px, 0) scale(1)';
  };

  return (
    <span
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`inline-block magnetic-word-item ${className}`}
    >
      {children}
    </span>
  );
};

/**
 * Razor-sharp typography with:
 * 1. Infinite-fade closest-side ambient fog behind the text (ZERO visible circle/box cutoff, ZERO blurry letters!)
 * 2. Smooth cursor-reactive magnetic word/letter motion + subtle fog tracking
 */
export const MagneticPhrase: React.FC<{
  text: string;
  tone?: GlowTone;
  perLetter?: boolean;
  className?: string;
  strength?: number;
}> = ({ text, tone = 'white', perLetter = false, className = '', strength = 11 }) => {
  const fogRef = useRef<HTMLSpanElement | null>(null);

  const handleGroupMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    const fog = fogRef.current;
    if (!fog) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const relY = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    fog.style.transform = `translate3d(${(relX * 26).toFixed(1)}px, ${(relY * 14).toFixed(1)}px, 0) scale(1.06)`;
  };

  const handleGroupLeave = () => {
    const fog = fogRef.current;
    if (!fog) return;
    fog.style.transform = 'translate3d(0px, 0px, 0) scale(1)';
  };

  const units = perLetter ? text.split('') : text.split(' ');

  return (
    <span
      onMouseMove={handleGroupMove}
      onMouseLeave={handleGroupLeave}
      className={`relative inline-flex flex-wrap items-baseline ${className}`}
    >
      {/* Boundary-Free Exponential-Falloff Ambient Mist (sits strictly BEHIND crisp text) */}
      <span
        ref={fogRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-14 -inset-y-12 -z-10 transition-transform duration-500 ease-out will-change-transform animate-mist-breathe"
        style={{ background: toneFogGradient[tone] }}
      />

      {perLetter ? (
        units.map((char, idx) => (
          <MagneticItem
            key={`${char}-${idx}`}
            strength={strength}
            className={toneTextClass[tone]}
          >
            {char === ' ' ? '\u00A0' : char}
          </MagneticItem>
        ))
      ) : (
        units.map((word, idx) => (
          <React.Fragment key={`${word}-${idx}`}>
            <MagneticItem strength={strength} className={toneTextClass[tone]}>
              {word}
            </MagneticItem>
            {idx < units.length - 1 && <span>&nbsp;</span>}
          </React.Fragment>
        ))
      )}
    </span>
  );
};

export type { MagneticWordProps };
export default MagneticPhrase;
