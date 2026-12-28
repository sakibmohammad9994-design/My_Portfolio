import React, { useState } from 'react';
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
      className="w-full py-24 sm:py-32 px-5 md:px-10 max-w-[1380px] mx-auto border-t border-white/[0.07] relative z-10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 mb-14 border-b border-white/[0.08]">
        <div>
          <p className="font-mono text-[11px] tracking-[0.26em] uppercase text-[#38bdf8] mb-3">
            02 // APPLIED AI LAB &amp; TECH STACK
          </p>
          <h2 className="font-display font-extrabold text-[clamp(2.3rem,5vw,4.4rem)] leading-[0.98] tracking-[-0.035em] text-white">
            Intelligence <span className="text-gradient-ember">&amp; Architecture.</span>
          </h2>
        </div>
        <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-white/45 md:text-right">
          RAG · PGVECTOR · REACT 19 · NODE.JS
        </p>
      </div>

      {/* 4 Research Pillar Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-20">
        {RESEARCH_TOPICS.map((topic, idx) => {
          const Icon = researchIconMap[topic.icon] || Sparkles;
          return (
            <div
              key={topic.id}
              className="scrolly-glass rounded-3xl p-7 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-2xl bg-white/[0.06] border border-white/12 flex items-center justify-center text-[#38bdf8] group-hover:text-[#fb923c] group-hover:border-[#ff5a1f]/45 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/45">
                    LAB 0{idx + 1}
                  </span>
                </div>
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#fb923c] mb-1.5">
                  {topic.focus}
                </p>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-2.5">
                  {topic.title}
                </h3>
                <p className="text-sm text-white/70 leading-relaxed mb-6">
                  {topic.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.08]">
                {topic.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.09] font-mono text-[10px] text-white/75"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Filterable Engineering Stack Matrix */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#fb923c] mb-1.5">
            TECHNICAL ARSENAL
          </p>
          <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
            Full-Stack &amp; AI Matrix
          </h3>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter skills by category">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  audioEngine.playClick();
                  setActiveCategory(cat);
                }}
                className={`px-3.5 py-2 rounded-full font-mono text-[10px] tracking-[0.14em] uppercase transition-all border active:scale-95 ${
                  active
                    ? 'bg-gradient-to-r from-[#ff5a1f] to-[#fb923c] text-white border-transparent font-semibold shadow-[0_6px_18px_rgba(255,90,31,0.35)]'
                    : 'bg-white/[0.05] text-white/70 border-white/12 hover:border-[#38bdf8]/50 hover:text-white'
                }`}
              >
                {cat === 'All' ? 'All Systems' : cat.split(' ')[0]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleCategories.map((cat) => {
          const Icon = skillIconMap[cat.icon] || Code2;
          return (
            <div
              key={cat.category}
              className="scrolly-glass rounded-3xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-xl bg-white/[0.06] border border-white/12 flex items-center justify-center text-[#38bdf8]">
                      <Icon className="w-4 h-4" />
                    </span>
                    <h4 className="font-display font-semibold text-sm text-white">
                      {cat.category}
                    </h4>
                  </div>
                  <span className="font-mono text-[10px] text-white/45">
                    {cat.skills.length} TOOLS
                  </span>
                </div>

                <div className="space-y-3.5">
                  {cat.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span className="font-medium text-sm text-white flex items-center gap-2">
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              skill.highlight ? 'bg-[#ff5a1f]' : 'bg-white/35'
                            }`}
                          />
                          {skill.name}
                        </span>
                        {skill.highlight && (
                          <span className="font-mono text-[9px] tracking-[0.14em] uppercase px-2 py-0.5 rounded bg-[#38bdf8]/15 border border-[#38bdf8]/35 text-[#bae6fd]">
                            Core
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-white/60 leading-relaxed pl-3.5">
                        {skill.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ResearchAndSkillsSection;
