import React, { useEffect, useRef, useState } from 'react';
import { useScroll, useSpring, useMotionValueEvent } from 'framer-motion';
import Overlay from './Overlay';

const FRAME_COUNT = 60;

interface ScrollyCanvasProps {
  onOpenAI: () => void;
}

const getFrameUrl = (index: number) => {
  const padded = String(index).padStart(2, '0');
  return `${import.meta.env.BASE_URL}sequence/frame_${padded}.webp`;
};

const ScrollyCanvas: React.FC<ScrollyCanvasProps> = ({ onOpenAI }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(FRAME_COUNT).fill(null));
  const currentFrameRef = useRef<number>(0);

  const [loadedCount, setLoadedCount] = useState(0);
  const [firstFrameReady, setFirstFrameReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Silky inertial spring smoothing over raw scroll for cinema-grade scrubbing
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 30,
    mass: 0.25,
    restDelta: 0.0005,
  });

  // High-DPI object-fit: cover canvas renderer (seamless on desktop & mobile)
  const drawFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const clamped = Math.max(0, Math.min(FRAME_COUNT - 1, frameIndex));

    // Find target frame or nearest already-loaded frame so there is NEVER a blank/white flash
    let img = imagesRef.current[clamped];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < FRAME_COUNT; offset++) {
        const prev = imagesRef.current[clamped - offset];
        if (prev && prev.complete && prev.naturalWidth > 0) {
          img = prev;
          break;
        }
        const next = imagesRef.current[clamped + offset];
        if (next && next.complete && next.naturalWidth > 0) {
          img = next;
          break;
        }
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = canvas.clientWidth;
    const ch = canvas.clientHeight;
    if (cw === 0 || ch === 0) return;

    const targetW = Math.round(cw * dpr);
    const targetH = Math.round(ch * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#09090d';
    ctx.fillRect(0, 0, cw, ch);

    // Object-fit: cover math keeping subject optically centered on Desktop & Mobile
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.max(cw / iw, ch / ih);
    const drawW = iw * scale;
    const drawH = ih * scale;
    const offsetX = (cw - drawW) * 0.5;
    // Bias slightly toward top on tall mobile viewports so portrait head & eyes sit cleanly
    const verticalBias = ch > cw ? 0.36 : 0.48;
    const offsetY = (ch - drawH) * verticalBias;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

    // Subtle edge readability vignette + bottom seamless fade into #09090d
    const sideVignette = ctx.createRadialGradient(
      cw * 0.5,
      ch * 0.45,
      Math.min(cw, ch) * 0.22,
      cw * 0.5,
      ch * 0.5,
      Math.max(cw, ch) * 0.78
    );
    sideVignette.addColorStop(0, 'rgba(9, 9, 13, 0)');
    sideVignette.addColorStop(1, 'rgba(9, 9, 13, 0.58)');
    ctx.fillStyle = sideVignette;
    ctx.fillRect(0, 0, cw, ch);

    const bottomFade = ctx.createLinearGradient(0, ch * 0.74, 0, ch);
    bottomFade.addColorStop(0, 'rgba(9, 9, 13, 0)');
    bottomFade.addColorStop(1, 'rgba(9, 9, 13, 0.96)');
    ctx.fillStyle = bottomFade;
    ctx.fillRect(0, ch * 0.74, cw, ch * 0.26);

    ctx.restore();
  };

  // Preload all 60 WebP frames with priority on anchor frames (0, 29, 59) for instant first paint
  useEffect(() => {
    let mounted = true;
    let count = 0;

    const loadSingle = (idx: number) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = getFrameUrl(idx);
      img.onload = () => {
        if (!mounted) return;
        imagesRef.current[idx] = img;
        count += 1;
        setLoadedCount(count);
        if (idx === 0) {
          setFirstFrameReady(true);
          drawFrame(currentFrameRef.current);
        } else if (idx === currentFrameRef.current) {
          drawFrame(idx);
        }
      };
    };

    // Prioritize key bookends first, then load every remaining frame smoothly
    const priorityOrder = [0, 59, 29, 15, 45];
    const remaining: number[] = [];
    for (let i = 0; i < FRAME_COUNT; i++) {
      if (!priorityOrder.includes(i)) remaining.push(i);
    }

    [...priorityOrder, ...remaining].forEach((idx) => loadSingle(idx));

    const handleResize = () => drawFrame(currentFrameRef.current);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      mounted = false;
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Map smoothed scroll progress (0..1) -> frame index (0..59)
  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const nextIdx = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(latest * (FRAME_COUNT - 1))));
    if (nextIdx !== currentFrameRef.current) {
      currentFrameRef.current = nextIdx;
      drawFrame(nextIdx);
    }
  });

  const loadPct = Math.round((loadedCount / FRAME_COUNT) * 100);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full h-[500vh] bg-[#09090d]"
      aria-label="Cinematic scrollytelling introduction"
    >
      {/* Sticky Full-Viewport Canvas + Parallax Story Overlay */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#09090d]">
        {/* HTML5 High-DPI Scrollytelling Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block transition-opacity duration-700"
          style={{ opacity: firstFrameReady ? 1 : 0 }}
        />

        {/* Instant Dark Dual-Tone Fallback Glow while Frame 00 paints (<150ms) */}
        {!firstFrameReady && (
          <div className="absolute inset-0 bg-[#09090d] flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <div className="w-10 h-10 rounded-full border-2 border-[#38bdf8]/30 border-t-[#ff5a1f] animate-spin" />
              <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-white/60">
                LOADING SEQUENCE {loadPct}%
              </span>
            </div>
          </div>
        )}

        {/* Subtle Dual-Tone Edge Ambient Atmosphere */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-[42vw] h-[42vw] rounded-full bg-[#1d4ed8]/12 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 w-[42vw] h-[42vw] rounded-full bg-[#ff5a1f]/12 blur-[130px]"
        />

        {/* Parallax Story Beats Overlay (z-10) */}
        <Overlay scrollYProgress={smoothProgress} onOpenAI={onOpenAI} />

        {/* Ultra-Subtle Frame Buffer Status Pill (disappears once 100% preloaded) */}
        {loadPct < 100 && firstFrameReady && (
          <div className="fixed bottom-5 left-5 z-30 px-3 py-1.5 rounded-full bg-[#09090d]/80 border border-white/10 backdrop-blur-md font-mono text-[10px] tracking-[0.16em] uppercase text-white/60">
            BUFFERING FRAMES {loadPct}%
          </div>
        )}
      </div>
    </section>
  );
};

export default ScrollyCanvas;
