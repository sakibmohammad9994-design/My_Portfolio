import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SKILLS_DATA } from '../../data/portfolioData';
import { Code2, Layout, Server, Database, Cpu, CheckCircle2 } from 'lucide-react';

const customEase = [0.16, 1, 0.3, 1];

const getCategoryIcon = (category: string) => {
  switch (category.toLowerCase()) {
    case 'programming languages':
      return Code2;
    case 'frontend engineering':
      return Layout;
    case 'backend & systems':
      return Server;
    default:
      return Cpu;
  }
};

const SkillsSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="skills" className="w-full py-28 px-6 md:px-12 max-w-[1360px] mx-auto border-t border-[var(--line)] relative z-10">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-20 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-xs text-[var(--mint)] tracking-widest uppercase">03 / TECHNICAL SPECIFICATION</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-normal text-[var(--paper)] tracking-tight">
            The Technology <span className="italic text-[var(--paper-muted)] font-serif">Matrix</span>
          </h2>
        </div>
        <p className="font-mono text-xs text-[var(--paper-faint)] tracking-widest uppercase">
          DISCIPLINES // STACKS
        </p>
      </div>

      {/* Grid of Skill Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILLS_DATA.map((cat, idx) => {
          const Icon = getCategoryIcon(cat.category);
          
          return (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: customEase }}
              className="craft-card rounded-2xl p-7 flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-[var(--line)] mb-6">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#191916] flex items-center justify-center border border-[var(--line)] text-[var(--mint)]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-sans font-medium text-base text-[var(--paper)]">
                      {cat.category}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[var(--paper-faint)]">
                    0{idx + 1}
                  </span>
                </div>

                {/* Skill List */}
                <div className="space-y-4">
                  {cat.skills.map((skill) => (
                    <div key={skill.name} className="group/item">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-sans font-medium text-sm text-[var(--paper)] flex items-center gap-2">
                          {skill.highlight && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--mint)]" />
                          )}
                          {skill.name}
                        </span>
                        {skill.highlight && (
                          <span className="font-mono text-[10px] text-[var(--mint)] bg-[var(--mint)]/10 px-2 py-0.5 rounded border border-[var(--mint)]/20">
                            Core
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[var(--paper-muted)] font-sans leading-relaxed">
                        {skill.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Decorative Line */}
              <div className="mt-8 pt-4 border-t border-[var(--line)] flex items-center justify-between text-[11px] font-mono text-[var(--paper-faint)]">
                <span>VERIFIED SKILLSET</span>
                <span>IIUC CSE</span>
              </div>
            </motion.div>
          );
        })}
      </div>

    </section>
  );
};

export default SkillsSection;
