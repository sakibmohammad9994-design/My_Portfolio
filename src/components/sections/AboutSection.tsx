import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BIOGRAPHY, CURRENT_STATUS, PERSONAL_INFO } from '../../data/portfolioData';
import { ArrowUpRight, GraduationCap, MapPin, Terminal, Compass } from 'lucide-react';

const customEase = [0.16, 1, 0.3, 1];

const AboutSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const dossierItems = [
    {
      label: 'Institution',
      value: 'International Islamic University Chittagong (IIUC)',
      meta: 'B.Sc. in Computer Science & Engineering (8th Semester Finalist)',
      icon: GraduationCap
    },
    {
      label: 'Current Academic Focus',
      value: 'Distributed Systems, Full-Stack Architecture & RAG Pipelines',
      meta: 'Cumulative CGPA above 3.00 with distinction track',
      icon: Terminal
    },
    {
      label: 'Geographic Base',
      value: 'Chittagong, Bangladesh (UTC+6)',
      meta: 'Open for remote global positions and on-site engineering roles',
      icon: MapPin
    },
    {
      label: 'Working Philosophy',
      value: 'Building ideas into reality, one reliable line of code at a time',
      meta: 'Pragmatism over hype, architectural discipline over quick hacks',
      icon: Compass
    }
  ];

  return (
    <section id="about" className="w-full py-28 px-6 md:px-12 max-w-[1360px] mx-auto border-t border-[var(--line)] relative z-10">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-xs text-[var(--mint)] tracking-widest uppercase">01 / IDENTITY & MANIFESTO</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-normal text-[var(--paper)] tracking-tight">
            The Dossier <span className="italic text-[var(--paper-muted)] font-serif">&amp; Roots</span>
          </h2>
        </div>
        <p className="font-mono text-xs text-[var(--paper-faint)] tracking-widest uppercase">
          CHITTAGONG // EST. 2026
        </p>
      </div>

      {/* Main Grid: Manifesto on Left, Dossier Cards on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Big Editorial Statement + Narrative */}
        <div className="lg:col-span-6 flex flex-col gap-8">
          <blockquote className="font-serif text-2xl sm:text-3xl md:text-4xl text-[var(--paper)] leading-[1.25] tracking-tight border-l-2 border-[var(--mint)] pl-6 py-1">
            "I bridge theoretical computer science with pragmatic product engineering — building dependable software that survives the real world."
          </blockquote>

          <div className="space-y-4 text-[var(--paper-muted)] font-sans text-base sm:text-lg leading-relaxed">
            <p>
              As a final-semester CSE undergraduate at International Islamic University Chittagong, my journey began with foundational systems in C and C++, understanding memory registers and algorithmic complexity from the ground up.
            </p>
            <p>
              Today, I channel that technical discipline into modern full-stack web architectures, building scalable React 19 frontends, resilient Node/Express backends, and AI pipelines powered by vector embeddings (pgvector) and large language models.
            </p>
          </div>

          {/* Quick Metrics Strip */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[var(--line)]">
            <div>
              <p className="font-serif text-3xl sm:text-4xl text-[var(--paper)] tabular-nums">8th</p>
              <p className="font-mono text-xs text-[var(--paper-faint)] uppercase tracking-wider mt-1">Final Semester</p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl text-[var(--mint)] tabular-nums">&gt; 3.00</p>
              <p className="font-mono text-xs text-[var(--paper-faint)] uppercase tracking-wider mt-1">Sustained CGPA</p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl text-[var(--paper)] tabular-nums">100%</p>
              <p className="font-mono text-xs text-[var(--paper-faint)] uppercase tracking-wider mt-1">Production Drive</p>
            </div>
          </div>
        </div>

        {/* Right Column: Tabular Dossier Cards */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          {dossierItems.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: customEase }}
                className="craft-card rounded-2xl p-6 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5 text-xs font-mono text-[var(--paper-muted)] uppercase tracking-wider">
                    <IconComponent className="w-3.5 h-3.5 text-[var(--mint)]" />
                    <span>{item.label}</span>
                  </div>
                  <span className="font-mono text-[10px] text-[var(--paper-faint)]">0{idx + 1}</span>
                </div>
                
                <h3 className="text-base sm:text-lg font-sans font-medium text-[var(--paper)] mt-1">
                  {item.value}
                </h3>
                
                <p className="text-xs sm:text-sm text-[var(--paper-muted)] font-sans">
                  {item.meta}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>

    </section>
  );
};

export default AboutSection;
