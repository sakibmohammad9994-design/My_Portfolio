import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  DatabaseZap,
  Sparkles,
  BookOpen,
  Layers,
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
} from 'lucide-react';
import { RESEARCH_TOPICS, SKILLS_DATA } from '../../data/portfolioData';
import { audioEngine } from '../../utils/audioEngine';

const atelierEase = [0.16, 1, 0.3, 1] as const;

const researchIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  DatabaseZap,
  Sparkles,
  BookOpen,
  Layers,
};

const skillIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Code2,
  Layout,
  Server,
  Database,
  Sparkles,
  Wrench,
};

const ResearchAndSkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', ...SKILLS_DATA.map((c) => c.category)];
  const visibleCategories =
    activeCategory === 'All'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((c) => c.category === activeCategory);

  return (
    <section
      id="research"
      className="w-full py-28 sm:py-36 px-5 md:px-10 max-w-[1440px] mx-auto border-t border-[#f4f0e8]/[0.08] relative z-10"
    >
      {/* Part 1: Applied AI & Systems Research Lab */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 mb-14 border-b border-[#f4f0e8]/[0.08]">
        <div>
          <p className="font-mono text-[11px] tracking-[0.26em] uppercase text-[#6de4d4] mb-3">
            03 // AI RESEARCH LAB &amp; STACK MATRIX
          </p>
          <h2 className="font-serif text-[clamp(2.6rem,5.5vw,4.8rem)] leading-[0.95] tracking-[-0.03em] text-[#f4f0e8]">
            Applied Intelligence <span className="italic text-[#d8b982]">&amp; Craft.</span>
          </h2>
        </div>
        <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#615d56] md:text-right">
          RAG · VECTOR SEARCH · FULL-STACK<br />
          EXPLORATORY R&amp;D
        </p>
      </div>

      {/* 4 Research Pillar Bento Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-24">
        {RESEARCH_TOPICS.map((topic, idx) => {
          const Icon = researchIconMap[topic.icon] || Sparkles;
          return (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: idx * 0.08, ease: atelierEase }}
              className="atelier-panel rounded-[26px] p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden group"
            >
              <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-[#6de4d4]/[0.07] blur-[55px] group-hover:bg-[#d8b982]/[0.14] transition-colors pointer-events-none" />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-2xl bg-[#131319] border border-[#d8b982]/25 flex items-center justify-center text-[#6de4d4] group-hover:text-[#f2dab0] group-hover:border-[#d8b982]/50 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#615d56]">
                    LAB // 0{idx + 1}
                  </span>
                </div>

                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#d8b982] mb-2">
                  {topic.focus}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#f4f0e8] leading-tight mb-3">
                  {topic.title}
                </h3>
                <p className="font-sans text-sm text-[#9c978d] leading-[1.7] mb-6">
                  {topic.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#f4f0e8]/[0.07]">
                {topic.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full bg-[#0a0a0e] border border-[#f4f0e8]/[0.08] font-mono text-[10px] text-[#b7b1a6]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Part 2: Interactive Filterable Technology Specification */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#d8b982] mb-2">
            TECHNICAL SPECIFICATION
          </p>
          <h3 className="font-serif text-3xl sm:text-4xl text-[#f4f0e8]">
            The Engineering <span className="italic text-[#9c978d]">Matrix</span>
          </h3>
        </div>

        {/* Interactive Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setActiveCategory(cat);
                }}
                data-cursor="FILTER"
                className={`px-3.5 py-2 rounded-full font-mono text-[10px] tracking-[0.14em] uppercase transition-all border ${
                  active
                    ? 'bg-gradient-to-r from-[#f4f0e8] to-[#e5cfa8] text-[#060607] border-transparent font-semibold'
                    : 'bg-[#0d0d11] text-[#9c978d] border-[#f4f0e8]/10 hover:border-[#d8b982]/40 hover:text-[#f4f0e8]'
                }`}
              >
                {cat === 'All' ? 'All Systems' : cat.split(' ')[0]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filtered Matrix Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleCategories.map((cat, idx) => {
          const Icon = skillIconMap[cat.icon] || Code2;
          return (
            <motion.div
              key={cat.category}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: idx * 0.06, ease: atelierEase }}
              className="atelier-panel rounded-3xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#f4f0e8]/[0.08]">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-xl bg-[#14141a] border border-[#d8b982]/25 flex items-center justify-center text-[#d8b982]">
                      <Icon className="w-4 h-4" />
                    </span>
                    <h4 className="font-sans font-semibold text-sm text-[#f4f0e8]">
                      {cat.category}
                    </h4>
                  </div>
                  <span className="font-mono text-[10px] text-[#615d56]">
                    {cat.skills.length} TOOLS
                  </span>
                </div>

                <div className="space-y-4">
                  {cat.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-sans font-medium text-sm text-[#f4f0e8] flex items-center gap-2">
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              skill.highlight ? 'bg-[#6de4d4]' : 'bg-[#615d56]'
                            }`}
                          />
                          {skill.name}
                        </span>
                        {skill.highlight && (
                          <span className="font-mono text-[9px] tracking-[0.14em] uppercase px-2 py-0.5 rounded bg-[#d8b982]/12 border border-[#d8b982]/30 text-[#f2dab0]">
                            Core
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#9c978d] leading-relaxed pl-3.5">
                        {skill.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 pt-3.5 border-t border-[#f4f0e8]/[0.06] flex items-center justify-between font-mono text-[10px] text-[#615d56]">
                <span>PRODUCTION VERIFIED</span>
                <span className="text-[#d8b982]">ATELIER // 26</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default ResearchAndSkillsSection;
