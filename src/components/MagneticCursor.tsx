import React, { useEffect, useState, useRef } from 'react';
import { audioEngine } from '../utils/audioEngine';

const MagneticCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;
    let lastInteractiveEl: Element | null = null;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const tagged = target?.closest('[data-cursor]') as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="button"], input, textarea');

      if (tagged) {
        const label = tagged.getAttribute('data-cursor') || '';
        setCursorLabel(label);
        setIsHoveringInteractive(true);
        if (lastInteractiveEl !== tagged) {
          audioEngine.playTick();
          lastInteractiveEl = tagged;
        }
      } else if (interactive) {
        setCursorLabel('');
        setIsHoveringInteractive(true);
        if (lastInteractiveEl !== interactive) {
          audioEngine.playTick();
          lastInteractiveEl = interactive;
        }
      } else {
        setCursorLabel('');
        setIsHoveringInteractive(false);
        lastInteractiveEl = null;
      }
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);
    const handleLeave = () => {
      setIsVisible(false);
      setCursorLabel('');
      setIsHoveringInteractive(false);
    };
    const handleScroll = () => {
      setCursorLabel('');
      setIsHoveringInteractive(false);
      lastInteractiveEl = null;
    };

    const loop = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown, { passive: true });
    window.addEventListener('mouseup', handleUp, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Instant Center Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[9998] -ml-[3px] -mt-[3px] transition-opacity duration-200"
        style={{ opacity: isVisible && !cursorLabel ? 1 : 0 }}
      >
        <div
          className={`w-[6px] h-[6px] rounded-full bg-[#f4f0e8] transition-transform duration-150 ${
            isPressed ? 'scale-150 bg-[#d8b982]' : 'scale-100'
          }`}
        />
      </div>

      {/* Spring Lagged Architectural Ring / Label Pill */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[9997] transition-opacity duration-300"
        style={{ opacity: isVisible ? 1 : 0 }}
      >
        {cursorLabel ? (
          <div
            className={`-translate-x-1/2 -translate-y-1/2 px-3.5 py-1.5 rounded-full bg-[#0d0d10]/90 border border-[#d8b982]/60 backdrop-blur-md text-[10px] font-mono tracking-[0.18em] uppercase text-[#f2dab0] whitespace-nowrap shadow-[0_8px_30px_rgba(0,0,0,0.6)] transition-transform duration-200 ${
              isPressed ? 'scale-90' : 'scale-100'
            }`}
          >
            {cursorLabel}
          </div>
        ) : (
          <div
            className={`-translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-300 ${
              isHoveringInteractive
                ? 'w-11 h-11 border-[#d8b982]/80 bg-[#d8b982]/10'
                : 'w-7 h-7 border-[#f4f0e8]/30 bg-transparent'
            } ${isPressed ? 'scale-75' : 'scale-100'}`}
          />
        )}
      </div>
    </>
  );
};

export default MagneticCursor;
