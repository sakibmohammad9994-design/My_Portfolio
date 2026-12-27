import React from 'react';

const ROW_ONE = [
  'FULL-STACK ARCHITECTURE',
  'GOOGLE GEMINI & GENAI SDK',
  'PGVECTOR RAG PIPELINES',
  'REACT 19 + TYPESCRIPT',
  'SUB-100MS WEBSOCKETS',
  'OFFLINE-FIRST PWA SYNC',
];

const ROW_TWO = [
  'AETHERIC INTELLIGENCE',
  'AYSHA TOWER ARENA',
  'POSTGRESQL & SUPABASE',
  'WEBGL & THREE.JS SHADERS',
  'IIUC CSE FINAL YEAR',
  'CHITTAGONG TO GLOBAL',
];

const KineticMarquee: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="marquee-track w-full py-10 border-y border-[#f4f0e8]/[0.07] bg-[#08080b]/70 backdrop-blur-sm overflow-hidden relative z-10 select-none"
    >
      {/* Side edge gradients */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#060607] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#060607] to-transparent z-10" />

      {/* Track 1: Serif Display Moving Left */}
      <div className="flex whitespace-nowrap mb-3">
        <div className="flex items-center animate-marquee-left">
          {[...ROW_ONE, ...ROW_ONE].map((item, idx) => (
            <div key={`r1-${idx}`} className="flex items-center">
              <span className="font-serif text-2xl sm:text-4xl tracking-tight text-[#f4f0e8]/85 px-6">
                {item}
              </span>
              <span className="text-[#d8b982] text-sm">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* Track 2: Technical Mono Moving Right */}
      <div className="flex whitespace-nowrap">
        <div className="flex items-center animate-marquee-right">
          {[...ROW_TWO, ...ROW_TWO].map((item, idx) => (
            <div key={`r2-${idx}`} className="flex items-center">
              <span className="font-mono text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#9c978d] px-6">
                {item}
              </span>
              <span className="text-[#6de4d4]/60 text-[10px]">◆</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default KineticMarquee;
