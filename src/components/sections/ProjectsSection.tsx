import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink, Layers, Sparkles, Database, Terminal } from 'lucide-react';
import { PROJECTS_DATA } from '../../data/portfolioData';

const customEase = [0.16, 1, 0.3, 1];

const ProjectsSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="projects" className="w-full py-28 px-6 md:px-12 max-w-[1360px] mx-auto border-t border-[var(--line)] relative z-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-20 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-xs text-[var(--mint)] tracking-widest uppercase">02 / SELECTED WORK</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-normal text-[var(--paper)] tracking-tight">
            Architected Systems <span className="italic text-[var(--paper-muted)] font-serif">&amp; AI Platforms</span>
          </h2>
        </div>
        <p className="font-mono text-xs text-[var(--paper-faint)] tracking-widest uppercase">
          PRODUCTION // CASE STUDIES
        </p>
      </div>

      {/* Projects List: High-End Studio Spreads */}
      <div className="space-y-16">
        {PROJECTS_DATA.map((project, index) => {
          const indexNum = index < 9 ? `0${index + 1}` : `${index + 1}`;
          
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: index * 0.1, ease: customEase }}
              className="craft-card rounded-3xl p-8 md:p-12 relative overflow-hidden group border border-[var(--line)] hover:border-[var(--line-strong)]"
            >
              {/* Top Meta Line */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[var(--line)] mb-8">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-semibold text-[var(--mint)] tabular-nums">{indexNum} //</span>
                  <span className="font-mono text-xs text-[var(--paper-muted)] uppercase tracking-wider">{project.type}</span>
                </div>
                {project.badge && (
                  <span className="px-3 py-1 rounded-full bg-[var(--mint)]/10 text-[var(--mint)] text-xs font-mono border border-[var(--mint)]/20">
                    {project.badge}
                  </span>
                )}
              </div>

              {/* Main Content Grid: Info on Left, Architecture & Highlights on Right */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                
                {/* Left Column (7 cols): Title, Tagline, Description & Actions */}
                <div className="lg:col-span-7 flex flex-col items-start">
                  <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[var(--paper)] tracking-tight mb-4 group-hover:text-[var(--mint)] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-base sm:text-lg text-[var(--paper-2)] font-sans font-medium mb-6">
                    {project.tagline}
                  </p>

                  <div className="space-y-3 mb-8 text-sm sm:text-base text-[var(--paper-muted)] font-sans leading-relaxed">
                    {project.description.map((desc, dIdx) => (
                      <p key={dIdx}>{desc}</p>
                    ))}
                  </div>

                  {/* Tech Stack Chips */}
                  <div className="flex flex-wrap gap-2 mb-10">
                    {project.techStack.map((tech) => (
                      <span 
                        key={tech} 
                        className="px-3 py-1 rounded-full bg-[#171714] border border-[var(--line)] text-xs font-mono text-[var(--paper-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-4 mt-auto">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-editorial-solid flex items-center gap-2 group/btn"
                      >
                        <span>Launch Live System</span>
                        <ArrowUpRight className="w-4 h-4 text-[var(--ink)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                      </a>
                    )}
                    
                    <a
                      href="https://github.com/sakibmohammad9994-design"
                      target="_blank"
                      rel="noreferrer"
                      className="btn-editorial-ghost flex items-center gap-2"
                    >
                      <Github className="w-4 h-4 text-[var(--paper-muted)]" />
                      <span>Inspect Code</span>
                    </a>
                  </div>
                </div>

                {/* Right Column (5 cols): Highlights & Architecture Ledger */}
                <div className="lg:col-span-5 flex flex-col gap-6 bg-[#0e0e0d] p-6 sm:p-8 rounded-2xl border border-[var(--line)]">
                  <div>
                    <h4 className="font-mono text-xs text-[var(--paper-muted)] uppercase tracking-wider mb-4 flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-[var(--mint)]" />
                      <span>Key Architectural Highlights</span>
                    </h4>
                    
                    <ul className="space-y-3">
                      {project.keyHighlights.map((hl, hlIdx) => (
                        <li key={hlIdx} className="flex items-start gap-3 text-xs sm:text-sm text-[var(--paper-muted)] font-sans">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--mint)] mt-1.5 flex-shrink-0" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {project.architectureDiagram && project.architectureDiagram.length > 0 && (
                    <div className="pt-6 border-t border-[var(--line)]">
                      <h4 className="font-mono text-xs text-[var(--paper-faint)] uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Layers className="w-3.5 h-3.5 text-[var(--paper-muted)]" />
                        <span>System Pipeline</span>
                      </h4>
                      <div className="space-y-2">
                        {project.architectureDiagram.map((pipe, pIdx) => (
                          <div 
                            key={pIdx} 
                            className="font-mono text-[11px] text-[var(--paper-muted)] bg-[#141412] px-3 py-1.5 rounded-lg border border-[var(--line)] flex items-center justify-between"
                          >
                            <span>{pipe}</span>
                            <span className="text-[var(--paper-faint)] text-[9px]">L{pIdx + 1}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </motion.div>
          );
        })}
      </div>

    </section>
  );
};

export default ProjectsSection;
