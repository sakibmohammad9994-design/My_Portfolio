import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Compass, Cpu, MapPin, ChevronRight, ChevronLeft } from 'lucide-react';
import { audioEngine } from '../../utils/audioEngine';

const atelierEase = [0.16, 1, 0.3, 1] as const;

const FILM_PLATES = [
  {
    id: 'coastal',
    num: '01',
    title: 'Bay of Bengal Horizon',
    subtitle: 'COASTAL EDITION · CHITTAGONG',
    src: 'about-sakib.png',
    objectPos: 'object-[50%_22%]',
    meta: 'ISO 200 · 50MM · NATURAL LIGHT',
  },
  {
    id: 'golden',
    num: '02',
    title: 'Golden Hour Precision',
    subtitle: 'EDITORIAL STUDY · OUTDOORS',
    src: 'contact-sakib.jpg',
    objectPos: 'object-[50%_18%]',
    meta: 'ISO 160 · 85MM · WARM AMBER',
  },
  {
    id: 'monochrome',
    num: '03',
    title: 'Noir Tailoring',
    subtitle: 'STUDIO MONOCHROME · FORMAL',
    src: 'sakib-bw-suit.png',
    objectPos: 'object-[50%_15%]',
    meta: 'ILFORD HP5 · HIGH CONTRAST',
  },
  {
    id: 'nocturne',
    num: '04',
    title: 'Midnight Drive',
    subtitle: 'NOCTURNE ARCHIVE · CHITTAGONG',
    src: 'car-contact.jpg',
    objectPos: 'object-[50%_30%]',
    meta: 'ISO 800 · NIGHT AMBIENT',
  },
];

const DOSSIER_PILLARS = [
  {
    num: 'I',
    label: 'Academic Standing',
    title: 'International Islamic University Chittagong',
    detail: 'B.Sc. in Computer Science & Engineering · 8th Semester Finalist · Sustained CGPA > 3.00',
    icon: GraduationCap,
  },
  {
    num: 'II',
    label: 'Engineering Craft',
    title: 'Full-Stack Web & Applied AI Systems',
    detail: 'End-to-end production apps combining React 19, TypeScript, Node/Express, PostgreSQL/pgvector, and Google Gemini SDK.',
    icon: Cpu,
  },
  {
    num: 'III',
    label: 'Design Philosophy',
    title: 'Reliability Meets Editorial Poise',
    detail: 'Building ideas into reality, one deliberate line of code at a time — where systems architecture feels effortless.',
    icon: Compass,
  },
  {
    num: 'IV',
    label: 'Coordinates & Availability',
    title: 'Chittagong, Bangladesh (UTC+6)',
    detail: 'Available for global remote full-stack / AI engineering roles and select flagship product partnerships.',
    icon: MapPin,
  },
];

const AboutSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentPlate = FILM_PLATES[activeIndex];

  const cyclePlate = (dir: number) => {
    audioEngine.playClick();
    setActiveIndex((prev) => (prev + dir + FILM_PLATES.length) % FILM_PLATES.length);
  };

  return (
    <section
      id="about"
      className="w-full py-28 sm:py-36 px-5 md:px-10 max-w-[1440px] mx-auto relative z-10"
    >
      {/* Editorial Section Masthead */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 mb-16 border-b border-[#f4f0e8]/[0.08]">
        <div>
          <p className="font-mono text-[11px] tracking-[0.26em] uppercase text-[#d8b982] mb-3">
            01 // THE DOSSIER &amp; MANIFESTO
          </p>
          <h2 className="font-serif text-[clamp(2.6rem,5.5vw,4.8rem)] leading-[0.95] tracking-[-0.03em] text-[#f4f0e8]">
            Systems rigor with an <span className="italic text-[#d8b982]">artisan&apos;s eye.</span>
          </h2>
        </div>
        <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#615d56] md:text-right">
          CHITTAGONG // ARCHIVE FOLIO<br />
          VOL. 04 · 2026
        </p>
      </div>

      {/* Main Split Editorial Spread */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-start">
        {/* Left: Interactive Curated Filmstrip Gallery (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div
            data-cursor="NEXT FRAME"
            onClick={() => cyclePlate(1)}
            className="relative aspect-[4/5] w-full rounded-[28px] overflow-hidden bg-[#0e0e12] border border-[#d8b982]/25 p-2.5 shadow-[0_30px_80px_rgba(0,0,0,0.7)] cursor-pointer group"
          >
            <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-[#070709]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentPlate.id}
                  src={`${import.meta.env.BASE_URL}${currentPlate.src}`}
                  alt={currentPlate.title}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.65, ease: atelierEase }}
                  className={`w-full h-full object-cover ${currentPlate.objectPos} transition-transform duration-700 group-hover:scale-[1.03]`}
                />
              </AnimatePresence>

              {/* Soft Top/Bottom Cinematic Shading (never cuts off the subject!) */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#060607]/90 via-transparent to-[#060607]/30 pointer-events-none" />

              {/* Film Roll Metadata Top */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[10px] font-mono tracking-[0.18em] uppercase">
                <span className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/10 text-[#f2dab0]">
                  FRAME {currentPlate.num} / 0{FILM_PLATES.length}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/10 text-[#f4f0e8]/80 hidden sm:inline">
                  {currentPlate.meta}
                </span>
              </div>

              {/* Caption Bottom */}
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#d8b982]">
                    {currentPlate.subtitle}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#f4f0e8] leading-tight">
                    {currentPlate.title}
                  </h3>
                </div>
                <span className="w-9 h-9 rounded-full bg-[#f4f0e8]/10 border border-[#f4f0e8]/20 backdrop-blur-md flex items-center justify-center text-[#f4f0e8] group-hover:bg-[#f4f0e8] group-hover:text-[#060607] transition-colors flex-shrink-0">
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>

          {/* Filmstrip Selector Bar */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-1">
              {FILM_PLATES.map((plate, idx) => (
                <button
                  key={plate.id}
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    setActiveIndex(idx);
                  }}
                  className={`flex-1 py-2.5 px-2 rounded-xl border font-mono text-[10px] tracking-widest uppercase transition-all ${
                    idx === activeIndex
                      ? 'bg-[#d8b982]/15 border-[#d8b982]/60 text-[#f2dab0]'
                      : 'bg-[#0e0e12]/70 border-[#f4f0e8]/[0.07] text-[#615d56] hover:text-[#f4f0e8]'
                  }`}
                >
                  {plate.num}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => cyclePlate(-1)}
                aria-label="Previous photo"
                className="w-9 h-9 rounded-xl bg-[#0e0e12] border border-[#f4f0e8]/10 hover:border-[#d8b982]/45 flex items-center justify-center text-[#9c978d] hover:text-[#f4f0e8] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => cyclePlate(1)}
                aria-label="Next photo"
                className="w-9 h-9 rounded-xl bg-[#0e0e12] border border-[#f4f0e8]/10 hover:border-[#d8b982]/45 flex items-center justify-center text-[#9c978d] hover:text-[#f4f0e8] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Editorial Manifesto + 4 Pillar Dossier Cards (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-10">
          <motion.blockquote
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, ease: atelierEase }}
            className="font-serif text-2xl sm:text-4xl text-[#f4f0e8] leading-[1.22] tracking-[-0.02em] border-l-2 border-[#d8b982] pl-6"
          >
            &ldquo;I bridge core computer science foundations with pragmatic product engineering —
            turning complex AI research and distributed workflows into software people genuinely love to use.&rdquo;
          </motion.blockquote>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, delay: 0.1, ease: atelierEase }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm sm:text-[15px] text-[#a59f94] leading-[1.75] font-sans"
          >
            <p>
              Trained in algorithms, memory models, and software architecture across eight rigorous
              semesters at <strong className="text-[#f4f0e8] font-medium">IIUC</strong>, I treat
              every product like an architectural structure — clean data contracts underneath,
              effortless ergonomics on top.
            </p>
            <p>
              From semantic RAG pipelines indexing scientific papers with{' '}
              <strong className="text-[#f2dab0] font-medium">Google Gemini &amp; pgvector</strong> to
              sub-100ms WebSocket esports arenas and offline-first PWAs, my obsession is shipping real
              systems that endure.
            </p>
          </motion.div>

          {/* Architectural Stat Bar */}
          <div className="grid grid-cols-3 gap-4 py-6 border-y border-[#f4f0e8]/[0.08]">
            <div>
              <div className="font-serif text-3xl sm:text-5xl text-[#f4f0e8] leading-none">8th</div>
              <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#9c978d] mt-2">
                CSE Semester
              </div>
            </div>
            <div>
              <div className="font-serif text-3xl sm:text-5xl text-[#d8b982] leading-none">&gt;3.00</div>
              <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#9c978d] mt-2">
                B.Sc. CGPA
              </div>
            </div>
            <div>
              <div className="font-serif text-3xl sm:text-5xl text-[#6de4d4] leading-none">03+</div>
              <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#9c978d] mt-2">
                Live Platforms
              </div>
            </div>
          </div>

          {/* 4 Atelier Dossier Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {DOSSIER_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.75, delay: idx * 0.08, ease: atelierEase }}
                  className="atelier-panel rounded-2xl p-5 flex flex-col gap-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] uppercase text-[#d8b982]">
                      <Icon className="w-3.5 h-3.5" />
                      {pillar.label}
                    </span>
                    <span className="font-serif italic text-sm text-[#615d56]">{pillar.num}</span>
                  </div>
                  <h3 className="font-sans font-semibold text-sm sm:text-base text-[#f4f0e8]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#9c978d] leading-relaxed font-sans">
                    {pillar.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
