import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Github,
  Layers,
  Sparkles,
  X,
  Activity,
  Radio,
  Cpu,
  CheckCircle2,
  Maximize2,
} from 'lucide-react';
import { PROJECTS_DATA } from '../../data/portfolioData';
import { ProjectItem } from '../../types';
import { audioEngine } from '../../utils/audioEngine';

const cinemaEase = [0.16, 1, 0.3, 1] as const;

const ProjectVisualPlate: React.FC<{ projectId: string }> = ({ projectId }) => {
  if (projectId === 'aetheric-intelligence') {
    return (
      <div
        className="relative w-full min-h-[240px] rounded-2xl border border-white/[0.08] overflow-hidden p-5 flex flex-col justify-between select-none"
        style={{
          background:
            'radial-gradient(circle at 12% 12%, rgba(56,189,248,0.14), transparent 50%), radial-gradient(circle at 88% 88%, rgba(255,90,31,0.15), transparent 50%), #0a0c14',
        }}
      >
        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono tracking-[0.16em] uppercase">
          <span className="flex items-center gap-1.5 text-[#38bdf8]">
            <Cpu className="w-3.5 h-3.5" />
            RAG VECTOR ENGINE
          </span>
          <span className="px-2 py-0.5 rounded bg-[#ff5a1f]/15 border border-[#ff5a1f]/35 text-[#fdba74]">
            COSINE 0.94
          </span>
        </div>

        <div className="relative z-10 my-3 flex-1 flex items-center justify-center">
          <svg viewBox="0 0 340 140" className="w-full h-full max-h-[140px] overflow-visible">
            <g stroke="#38bdf8" strokeOpacity="0.34" strokeWidth="1">
              <line x1="55" y1="34" x2="170" y2="70" />
              <line x1="55" y1="106" x2="170" y2="70" />
            </g>
            <g stroke="#ff5a1f" strokeOpacity="0.38" strokeWidth="1">
              <line x1="170" y1="70" x2="285" y2="34" />
              <line x1="170" y1="70" x2="285" y2="106" />
            </g>
            <circle cx="170" cy="70" r="25" fill="#0d1018" stroke="#ff5a1f" strokeWidth="1.2" />
            <circle cx="170" cy="70" r="33" fill="none" stroke="#38bdf8" strokeOpacity="0.35" strokeDasharray="3 4" />
            <text x="170" y="68" textAnchor="middle" fill="#ffffff" fontSize="9" fontFamily="JetBrains Mono">
              GEMINI
            </text>
            <text x="170" y="79" textAnchor="middle" fill="#38bdf8" fontSize="7" fontFamily="JetBrains Mono">
              PGVECTOR
            </text>
            {[
              { x: 55, y: 34, label: 'CROSSREF' },
              { x: 55, y: 106, label: 'SEMANTIC' },
              { x: 285, y: 34, label: 'GAP AI' },
              { x: 285, y: 106, label: 'DOCX/PDF' },
            ].map((node) => (
              <g key={node.label}>
                <rect
                  x={node.x - 36}
                  y={node.y - 12}
                  width="72"
                  height="24"
                  rx="12"
                  fill="#121521"
                  stroke="rgba(255,255,255,0.16)"
                />
                <text
                  x={node.x}
                  y={node.y + 3}
                  textAnchor="middle"
                  fill="#e2e8f0"
                  fontSize="7.5"
                  fontFamily="JetBrains Mono"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-2 pt-3 border-t border-white/[0.08] font-mono text-[10px]">
          <div>
            <span className="text-white/45 block">INDEX</span>
            <span className="text-white">10K+ PAPERS</span>
          </div>
          <div>
            <span className="text-white/45 block">STORE</span>
            <span className="text-[#fdba74]">PGVECTOR</span>
          </div>
          <div className="text-right">
            <span className="text-white/45 block">EXPORT</span>
            <span className="text-[#38bdf8]">DOCX / PDF</span>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'aysha-tower-arena') {
    return (
      <div
        className="relative w-full min-h-[240px] rounded-2xl border border-white/[0.08] overflow-hidden p-5 flex flex-col justify-between select-none"
        style={{
          background:
            'radial-gradient(circle at 88% 12%, rgba(255,90,31,0.15), transparent 50%), radial-gradient(circle at 12% 88%, rgba(56,189,248,0.12), transparent 50%), #0a0c14',
        }}
      >
        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono tracking-[0.16em] uppercase">
          <span className="flex items-center gap-1.5 text-[#fdba74]">
            <Radio className="w-3.5 h-3.5 text-[#ff5a1f]" />
            WEBSOCKET LIVE ARENA
          </span>
          <span className="px-2 py-0.5 rounded bg-[#38bdf8]/15 border border-[#38bdf8]/30 text-[#bae6fd]">
            &lt; 80MS SYNC
          </span>
        </div>

        <div className="relative z-10 my-3 space-y-2.5">
          <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-between">
            <div>
              <div className="font-mono text-[9px] text-white/45 uppercase">SEED #01</div>
              <div className="font-display font-bold text-sm text-white">SAKIB XI</div>
            </div>
            <div className="px-3.5 py-1 rounded-lg bg-[#09090d] border border-[#ff5a1f]/35 font-mono font-bold text-2xl text-white">
              3 <span className="text-[#ff5a1f] mx-0.5">:</span> 1
            </div>
            <div className="text-right">
              <div className="font-mono text-[9px] text-white/45 uppercase">SEED #02</div>
              <div className="font-display font-bold text-sm text-white">ARENA FC</div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center font-mono text-[9px]">
            <div className="p-2 rounded-xl bg-white/[0.04] border border-white/[0.07]">
              <div className="text-white/45">DRAFT</div>
              <div className="text-white mt-0.5">21-MAN</div>
            </div>
            <div className="p-2 rounded-xl bg-white/[0.04] border border-white/[0.07]">
              <div className="text-white/45">WHEEL</div>
              <div className="text-[#38bdf8] mt-0.5">LOTTERY</div>
            </div>
            <div className="p-2 rounded-xl bg-white/[0.04] border border-white/[0.07]">
              <div className="text-white/45">STATS</div>
              <div className="text-[#fdba74] mt-0.5">H2H MATRIX</div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between pt-3 border-t border-white/[0.08] font-mono text-[10px] text-white/55">
          <span>SUPABASE REALTIME</span>
          <span className="text-[#38bdf8]">EA FC 25 HUB</span>
        </div>
      </div>
    );
  }

  const cells = [
    1, 2, 3, 2, 4, 3, 2, 4, 4, 3, 1, 3, 4, 4,
    2, 3, 4, 4, 3, 2, 4, 3, 4, 4, 3, 2, 4, 3,
    1, 4, 3, 2, 4, 4, 3, 4, 2, 3, 4, 4, 3, 4,
    3, 2, 4, 3, 4, 4, 4, 3, 4, 4, 2, 4, 4, 4,
  ];
  const tone = (lvl: number) =>
    lvl === 4
      ? 'bg-[#ff5a1f]'
      : lvl === 3
      ? 'bg-[#38bdf8]/80'
      : lvl === 2
      ? 'bg-[#fb923c]/40'
      : 'bg-white/[0.08]';

  return (
    <div
      className="relative w-full min-h-[240px] rounded-2xl border border-white/[0.08] overflow-hidden p-5 flex flex-col justify-between select-none"
      style={{
        background:
          'radial-gradient(circle at 50% 90%, rgba(56,189,248,0.13), transparent 55%), #0a0c14',
      }}
    >
      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono tracking-[0.16em] uppercase">
        <span className="flex items-center gap-1.5 text-[#38bdf8]">
          <Activity className="w-3.5 h-3.5" />
          OFFLINE-FIRST PWA
        </span>
        <span className="px-2 py-0.5 rounded bg-[#ff5a1f]/15 border border-[#ff5a1f]/35 text-[#fdba74]">
          STREAK 42D
        </span>
      </div>

      <div className="relative z-10 my-3 p-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08]">
        <div className="flex items-center justify-between text-[9px] font-mono text-white/50 mb-2.5 uppercase tracking-widest">
          <span>CANVAS STREAK HEATMAP</span>
          <span className="text-[#38bdf8]">96.4% SYNCED</span>
        </div>
        <div className="grid grid-cols-14 gap-1">
          {cells.map((lvl, idx) => (
            <div key={idx} className={`aspect-square rounded-[3px] ${tone(lvl)}`} />
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between pt-3 border-t border-white/[0.08] font-mono text-[10px] text-white/55">
        <span>LOCAL ↔ FIRESTORE</span>
        <span className="text-[#fdba74]">CSV + IOS SAFE</span>
      </div>
    </div>
  );
};

const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="w-full py-24 sm:py-32 px-5 md:px-10 max-w-[1380px] mx-auto relative z-10"
      style={{
        background:
          'radial-gradient(600px circle at 10% 18%, rgba(29, 78, 216, 0.08), transparent 65%), radial-gradient(600px circle at 90% 85%, rgba(255, 90, 31, 0.07), transparent 65%)',
      }}
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 mb-14 border-b border-white/[0.08]">
        <div>
          <p className="font-mono text-[11px] tracking-[0.26em] uppercase eyebrow-ember mb-3">
            01 // SELECTED WORK
          </p>
          <h2 className="font-display font-extrabold text-[clamp(2.3rem,5vw,4.4rem)] leading-[0.98] tracking-[-0.035em]">
            <span className="living-aura living-aura--white">
              <span className="living-text glow-white-text">Featured</span>
            </span>{' '}
            <span className="living-aura living-aura--dual">
              <span className="living-text text-gradient-dual">Case Studies.</span>
            </span>
          </h2>
        </div>
        <p className="text-sm text-white/65 max-w-md leading-relaxed">
          Production-grade web platforms &amp; AI systems built from scratch — tap any card to
          inspect its architecture blueprint or launch the live deployment.
        </p>
      </div>

      {/* Modern Dark Glass Case Study Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {PROJECTS_DATA.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{ duration: 0.45, delay: index * 0.06, ease: cinemaEase }}
            className="scrolly-glass rounded-3xl p-6 flex flex-col justify-between group relative overflow-hidden"
          >
            <div className="absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-[#38bdf8]/45 group-hover:via-[#ff5a1f]/75 to-transparent transition-colors" />

            <div>
              <div className="flex items-center justify-between gap-2 mb-5">
                <span className="font-mono text-[11px] tracking-[0.18em] text-[#38bdf8]">
                  0{index + 1}
                </span>
                {project.badge && (
                  <span className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 font-mono text-[10px] tracking-wider uppercase text-white/80">
                    {project.badge}
                  </span>
                )}
              </div>

              {/* Clickable Visual Plate */}
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setSelectedProject(project);
                }}
                aria-label={`Open ${project.title} Architecture Blueprint`}
                className="w-full text-left mb-6 block transition-transform duration-300 group-hover:-translate-y-1 active:scale-[0.99]"
              >
                <ProjectVisualPlate projectId={project.id} />
              </button>

              <h3 className="font-display font-bold text-2xl glow-white-soft tracking-[-0.025em] mb-1.5 group-hover:text-[#fdba74] transition-colors">
                {project.title}
              </h3>
              <p className="text-xs font-medium text-[#38bdf8] mb-3">{project.tagline}</p>
              <p className="text-sm text-white/70 leading-relaxed mb-5 line-clamp-3">
                {project.description[0]}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.techStack.slice(0, 6).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.09] font-mono text-[10px] text-white/75"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => audioEngine.playClick()}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white text-[#09090d] hover:bg-[#ff5a1f] hover:text-white text-xs font-semibold transition-colors active:scale-95"
                >
                  <span>Live App</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    setSelectedProject(project);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-white/[0.06] border border-white/12 hover:border-[#38bdf8]/60 text-xs font-medium text-white/85 hover:text-white transition-colors active:scale-95"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#38bdf8]" />
                  <span>Blueprint</span>
                </button>
                <a
                  href="https://github.com/sakibmohammad9994-design"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => audioEngine.playClick()}
                  aria-label="Inspect GitHub source"
                  className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/12 hover:border-white/35 flex items-center justify-center text-white/80 hover:text-white transition-colors active:scale-95"
                >
                  <Github className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Architecture Blueprint Dialog Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[9600] bg-black/82 backdrop-blur-md flex items-center justify-center px-4 sm:px-8 py-12"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedProject.title} Architecture Blueprint`}
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.24, ease: cinemaEase }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[82vh] overflow-y-auto rounded-3xl bg-[#0c0e16] border border-white/15 p-6 sm:p-10 shadow-[0_32px_90px_rgba(0,0,0,0.9)]"
            >
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#fb923c] mb-2">
                    ARCHITECTURE BLUEPRINT // {selectedProject.badge || 'SYSTEM'}
                  </p>
                  <h3 className="font-display font-extrabold text-2xl sm:text-4xl text-white">
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm text-[#38bdf8] mt-1">{selectedProject.tagline}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close blueprint modal"
                  className="p-2.5 rounded-full bg-white/[0.08] border border-white/15 text-white/80 hover:text-white active:scale-95"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-6 space-y-6">
                <div>
                  <h4 className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/55 mb-3">
                    ENGINEERING OVERVIEW
                  </h4>
                  <div className="space-y-2.5 text-sm text-white/80 leading-relaxed">
                    {selectedProject.description.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </div>

                {selectedProject.architectureDiagram && selectedProject.architectureDiagram.length > 0 && (
                  <div>
                    <h4 className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#38bdf8] mb-3 flex items-center gap-2">
                      <Layers className="w-3.5 h-3.5" />
                      SYSTEM PIPELINE LAYERS
                    </h4>
                    <div className="space-y-2">
                      {selectedProject.architectureDiagram.map((layer, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.09] font-mono text-xs text-white"
                        >
                          <span>{layer}</span>
                          <span className="text-[10px] text-[#fb923c]">LAYER 0{idx + 1}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h4 className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#fb923c] mb-3 flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    KEY ACHIEVEMENTS &amp; CAPABILITIES
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.keyHighlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-white/80">
                        <CheckCircle2 className="w-4 h-4 text-[#38bdf8] mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.techStack.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 font-mono text-[10px] text-white/75"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-cinema-ember"
                  >
                    <span>Launch Live App</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
