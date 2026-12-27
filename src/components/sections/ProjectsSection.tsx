import React, { useState } from 'react';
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

const atelierEase = [0.16, 1, 0.3, 1] as const;

// Bespoke handcrafted interactive visual plates for each flagship project
const ProjectVisualPlate: React.FC<{ projectId: string }> = ({ projectId }) => {
  if (projectId === 'aetheric-intelligence') {
    return (
      <div className="relative w-full h-full min-h-[260px] sm:min-h-[300px] rounded-2xl bg-[#08080c] border border-[#f4f0e8]/[0.08] overflow-hidden p-5 flex flex-col justify-between select-none">
        {/* Ambient radial glow */}
        <div className="absolute -top-12 -right-12 w-56 h-56 rounded-full bg-[#6de4d4]/15 blur-[60px] pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-56 h-56 rounded-full bg-[#d8b982]/15 blur-[60px] pointer-events-none" />

        {/* Header Telemetry */}
        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono tracking-[0.16em] uppercase">
          <span className="flex items-center gap-1.5 text-[#6de4d4]">
            <Cpu className="w-3.5 h-3.5" />
            RAG VECTOR ENGINE
          </span>
          <span className="px-2 py-0.5 rounded bg-[#6de4d4]/10 border border-[#6de4d4]/25 text-[#6de4d4]">
            COSINE 0.94
          </span>
        </div>

        {/* Interactive Animated Knowledge Graph SVG */}
        <div className="relative z-10 my-4 flex-1 flex items-center justify-center">
          <svg viewBox="0 0 340 150" className="w-full h-full max-h-[155px] overflow-visible">
            {/* Connection Lines */}
            <g stroke="#d8b982" strokeOpacity="0.28" strokeWidth="1">
              <line x1="55" y1="38" x2="170" y2="75" />
              <line x1="55" y1="112" x2="170" y2="75" />
              <line x1="170" y1="75" x2="285" y2="38" />
              <line x1="170" y1="75" x2="285" y2="112" />
              <line x1="170" y1="75" x2="170" y2="18" stroke="#6de4d4" strokeOpacity="0.45" />
            </g>
            {/* Animated Signal Pulses */}
            <circle r="3" fill="#6de4d4">
              <animateMotion dur="2.8s" repeatCount="indefinite" path="M55,38 L170,75 L285,38" />
            </circle>
            <circle r="3" fill="#f2dab0">
              <animateMotion dur="3.4s" repeatCount="indefinite" path="M55,112 L170,75 L285,112" />
            </circle>
            {/* Central Gemini + pgvector Core */}
            <circle cx="170" cy="75" r="26" fill="#0d0d13" stroke="#d8b982" strokeWidth="1.2" />
            <circle cx="170" cy="75" r="34" fill="none" stroke="#6de4d4" strokeOpacity="0.3" strokeDasharray="3 4" />
            <text x="170" y="73" textAnchor="middle" fill="#f4f0e8" fontSize="9" fontFamily="JetBrains Mono">
              GEMINI
            </text>
            <text x="170" y="84" textAnchor="middle" fill="#6de4d4" fontSize="7" fontFamily="JetBrains Mono">
              PGVECTOR
            </text>
            {/* Satellite Nodes */}
            {[
              { x: 55, y: 38, label: 'CROSSREF' },
              { x: 55, y: 112, label: 'SEMANTIC' },
              { x: 285, y: 38, label: 'GAP AI' },
              { x: 285, y: 112, label: 'DOCX/PDF' },
            ].map((node) => (
              <g key={node.label}>
                <rect
                  x={node.x - 36}
                  y={node.y - 12}
                  width="72"
                  height="24"
                  rx="12"
                  fill="#121218"
                  stroke="rgba(244,240,232,0.16)"
                />
                <text
                  x={node.x}
                  y={node.y + 3}
                  textAnchor="middle"
                  fill="#ded8cc"
                  fontSize="7.5"
                  fontFamily="JetBrains Mono"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Footer Live Metrics */}
        <div className="relative z-10 grid grid-cols-3 gap-2 pt-3 border-t border-[#f4f0e8]/[0.07] font-mono text-[10px]">
          <div>
            <span className="text-[#615d56] block">INDEX</span>
            <span className="text-[#f4f0e8]">10K+ PAPERS</span>
          </div>
          <div>
            <span className="text-[#615d56] block">STORAGE</span>
            <span className="text-[#f2dab0]">POSTGRES + VEC</span>
          </div>
          <div className="text-right">
            <span className="text-[#615d56] block">EXPORT</span>
            <span className="text-[#6de4d4]">DOCX / PDF</span>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'aysha-tower-arena') {
    return (
      <div className="relative w-full h-full min-h-[260px] sm:min-h-[300px] rounded-2xl bg-[#08080c] border border-[#f4f0e8]/[0.08] overflow-hidden p-5 flex flex-col justify-between select-none">
        <div className="absolute -top-12 -left-12 w-56 h-56 rounded-full bg-[#d8b982]/14 blur-[65px] pointer-events-none" />
        <div className="absolute -bottom-10 -right-10 w-52 h-52 rounded-full bg-[#6de4d4]/10 blur-[60px] pointer-events-none" />

        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono tracking-[0.16em] uppercase">
          <span className="flex items-center gap-1.5 text-[#f2dab0]">
            <Radio className="w-3.5 h-3.5 text-[#6de4d4] animate-pulse" />
            WEBSOCKET LIVE ARENA
          </span>
          <span className="px-2 py-0.5 rounded bg-[#d8b982]/15 border border-[#d8b982]/30 text-[#f2dab0]">
            LATENCY &lt; 80MS
          </span>
        </div>

        {/* Live Match Broadcast HUD */}
        <div className="relative z-10 my-4 space-y-3">
          <div className="p-4 rounded-xl bg-[#111117]/90 border border-[#d8b982]/25 flex items-center justify-between">
            <div className="text-left">
              <div className="font-mono text-[9px] text-[#9c978d] uppercase">HOME SEED #01</div>
              <div className="font-display font-bold text-base text-[#f4f0e8] tracking-wide">SAKIB XI</div>
            </div>
            <div className="px-4 py-1.5 rounded-lg bg-[#060607] border border-[#f4f0e8]/10 font-serif text-3xl text-[#f2dab0] tabular-nums">
              3 <span className="text-[#615d56] text-xl mx-1">:</span> 1
            </div>
            <div className="text-right">
              <div className="font-mono text-[9px] text-[#9c978d] uppercase">AWAY SEED #02</div>
              <div className="font-display font-bold text-base text-[#f4f0e8] tracking-wide">ARENA FC</div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center font-mono text-[10px]">
            <div className="p-2.5 rounded-xl bg-[#101015] border border-[#f4f0e8]/[0.06]">
              <div className="text-[#615d56]">DRAFT</div>
              <div className="text-[#f4f0e8] mt-0.5">21-MAN SQUAD</div>
            </div>
            <div className="p-2.5 rounded-xl bg-[#101015] border border-[#f4f0e8]/[0.06]">
              <div className="text-[#615d56]">ENGINE</div>
              <div className="text-[#6de4d4] mt-0.5">LOTTERY WHEEL</div>
            </div>
            <div className="p-2.5 rounded-xl bg-[#101015] border border-[#f4f0e8]/[0.06]">
              <div className="text-[#615d56]">ANALYTICS</div>
              <div className="text-[#f2dab0] mt-0.5">H2H MATRIX</div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between pt-3 border-t border-[#f4f0e8]/[0.07] font-mono text-[10px] text-[#9c978d]">
          <span>SUPABASE REALTIME</span>
          <span className="text-[#6de4d4]">EA FC 25 LEAGUE HUB</span>
        </div>
      </div>
    );
  }

  // Personal Habit Tracker — Offline-first PWA Canvas Heatmap Plate
  const cells = [
    1, 2, 3, 2, 4, 3, 2, 4, 4, 3, 1, 3, 4, 4,
    2, 3, 4, 4, 3, 2, 4, 3, 4, 4, 3, 2, 4, 3,
    1, 4, 3, 2, 4, 4, 3, 4, 2, 3, 4, 4, 3, 4,
    3, 2, 4, 3, 4, 4, 4, 3, 4, 4, 2, 4, 4, 4,
  ];
  const tone = (lvl: number) =>
    lvl === 4
      ? 'bg-[#d8b982]'
      : lvl === 3
      ? 'bg-[#6de4d4]/75'
      : lvl === 2
      ? 'bg-[#d8b982]/35'
      : 'bg-[#f4f0e8]/[0.08]';

  return (
    <div className="relative w-full h-full min-h-[260px] sm:min-h-[300px] rounded-2xl bg-[#08080c] border border-[#f4f0e8]/[0.08] overflow-hidden p-5 flex flex-col justify-between select-none">
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-64 h-44 rounded-full bg-[#d8b982]/12 blur-[60px] pointer-events-none" />

      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono tracking-[0.16em] uppercase">
        <span className="flex items-center gap-1.5 text-[#6de4d4]">
          <Activity className="w-3.5 h-3.5" />
          OFFLINE-FIRST PWA SYNC
        </span>
        <span className="px-2 py-0.5 rounded bg-[#6de4d4]/10 border border-[#6de4d4]/25 text-[#6de4d4]">
          STREAK 42D
        </span>
      </div>

      {/* Canvas-inspired Streak Heatmap */}
      <div className="relative z-10 my-4 p-4 rounded-xl bg-[#101016]/90 border border-[#f4f0e8]/[0.07]">
        <div className="flex items-center justify-between text-[9px] font-mono text-[#9c978d] mb-3 uppercase tracking-widest">
          <span>CHRONICLE CONSISTENCY HEATMAP</span>
          <span className="text-[#f2dab0]">96.4% SYNCED</span>
        </div>
        <div className="grid grid-cols-14 gap-1.5">
          {cells.map((lvl, idx) => (
            <div
              key={idx}
              className={`aspect-square rounded-[3px] ${tone(lvl)} transition-transform hover:scale-125`}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between pt-3 border-t border-[#f4f0e8]/[0.07] font-mono text-[10px] text-[#9c978d]">
        <span>LOCAL ↔ FIRESTORE MERGE</span>
        <span className="text-[#f2dab0]">CSV EXPORT + IOS SAFE</span>
      </div>
    </div>
  );
};

const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="w-full py-28 sm:py-36 px-5 md:px-10 max-w-[1440px] mx-auto border-t border-[#f4f0e8]/[0.08] relative z-10"
    >
      {/* Editorial Exhibition Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 mb-16 border-b border-[#f4f0e8]/[0.08]">
        <div>
          <p className="font-mono text-[11px] tracking-[0.26em] uppercase text-[#d8b982] mb-3">
            02 // SELECTED WORKS EXHIBITION
          </p>
          <h2 className="font-serif text-[clamp(2.6rem,5.5vw,4.8rem)] leading-[0.95] tracking-[-0.03em] text-[#f4f0e8]">
            Shipped Production <span className="italic text-[#d8b982]">Masterpieces.</span>
          </h2>
        </div>
        <p className="font-sans text-sm text-[#9c978d] max-w-sm">
          Three live, architected software systems — click any exhibition plate to open its complete
          engineering blueprint.
        </p>
      </div>

      {/* Exhibition Plates */}
      <div className="space-y-12">
        {PROJECTS_DATA.map((project, index) => {
          const num = `0${index + 1}`;
          const reverseLayout = index % 2 === 1;

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.6, delay: index * 0.05, ease: atelierEase }}
              className="atelier-panel rounded-[32px] p-6 sm:p-10 lg:p-12 relative overflow-hidden group"
            >
              {/* Subtle top champagne accent shimmer */}
              <div className="absolute top-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-[#d8b982]/45 to-transparent opacity-60" />

              {/* Plate Meta Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#f4f0e8]/[0.07]">
                <div className="flex items-center gap-3">
                  <span className="font-serif italic text-2xl text-[#d8b982] leading-none">{num}</span>
                  <span className="w-6 h-px bg-[#d8b982]/40" />
                  <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#9c978d]">
                    {project.type}
                  </span>
                </div>
                {project.badge && (
                  <span className="px-3 py-1 rounded-full bg-[#d8b982]/10 border border-[#d8b982]/30 text-[10px] font-mono tracking-[0.16em] uppercase text-[#f2dab0]">
                    {project.badge}
                  </span>
                )}
              </div>

              {/* Asymmetric Exhibition Split */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Visual Telemetry Plate (5 cols) */}
                <div
                  className={`lg:col-span-5 ${reverseLayout ? 'lg:order-2' : 'lg:order-1'}`}
                  data-cursor="BLUEPRINT"
                  onClick={() => {
                    audioEngine.playClick();
                    setSelectedProject(project);
                  }}
                >
                  <div className="cursor-pointer transition-transform duration-500 group-hover:-translate-y-1">
                    <ProjectVisualPlate projectId={project.id} />
                  </div>
                </div>

                {/* Editorial Details (7 cols) */}
                <div className={`lg:col-span-7 flex flex-col items-start ${reverseLayout ? 'lg:order-1' : 'lg:order-2'}`}>
                  <h3 className="font-serif text-3xl sm:text-5xl text-[#f4f0e8] tracking-[-0.025em] leading-[1.02] mb-3 group-hover:text-[#f2dab0] transition-colors">
                    {project.title}
                  </h3>

                  <p className="font-sans text-base sm:text-lg text-[#d8b982] font-medium mb-5">
                    {project.tagline}
                  </p>

                  <p className="font-sans text-sm sm:text-[15px] text-[#a59f94] leading-[1.75] mb-6">
                    {project.description[0]} {project.description[1]}
                  </p>

                  {/* Top 3 Highlights */}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-7 w-full">
                    {project.keyHighlights.slice(0, 4).map((hl, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-xs text-[#cfc9bd] bg-[#0b0b0f]/80 border border-[#f4f0e8]/[0.06] rounded-xl px-3.5 py-2.5"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#6de4d4] mt-0.5 flex-shrink-0" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-8">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full bg-[#14141a] border border-[#f4f0e8]/[0.08] font-mono text-[10px] tracking-wider text-[#b7b1a6]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Row */}
                  <div className="flex flex-wrap items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => audioEngine.playClick()}
                        data-cursor="LIVE ↗"
                        className="btn-gold-solid group/btn"
                      >
                        <span>Launch Live App</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        audioEngine.playClick();
                        setSelectedProject(project);
                      }}
                      data-cursor="INSPECT"
                      className="btn-atelier-ghost"
                    >
                      <Maximize2 className="w-3.5 h-3.5 text-[#d8b982]" />
                      <span>Architecture Blueprint</span>
                    </button>

                    <a
                      href="https://github.com/sakibmohammad9994-design"
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => audioEngine.playClick()}
                      data-cursor="CODE ↗"
                      className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-mono uppercase tracking-wider text-[#9c978d] hover:text-[#f4f0e8] transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>Source</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Full-Screen Glass Case-Study Blueprint Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[9600] bg-black/82 backdrop-blur-xl flex items-center justify-center px-4 sm:px-8 py-12"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedProject.title} Architecture Blueprint`}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.32, ease: atelierEase }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[82vh] overflow-y-auto rounded-[32px] bg-[#0c0c10] border border-[#d8b982]/35 p-6 sm:p-10 shadow-[0_40px_120px_rgba(0,0,0,0.9)]"
            >
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#f4f0e8]/[0.08]">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#d8b982] mb-2">
                    ARCHITECTURE BLUEPRINT // {selectedProject.badge || 'SYSTEM'}
                  </p>
                  <h3 className="font-serif text-3xl sm:text-5xl text-[#f4f0e8] leading-none">
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm text-[#9c978d] mt-2">{selectedProject.tagline}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-full bg-[#15151b] border border-[#f4f0e8]/10 text-[#9c978d] hover:text-[#f4f0e8]"
                  aria-label="Close blueprint modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-6 space-y-6">
                <div>
                  <h4 className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#9c978d] mb-3">
                    ENGINEERING OVERVIEW
                  </h4>
                  <div className="space-y-2.5 text-sm text-[#cfc9bd] leading-relaxed">
                    {selectedProject.description.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </div>

                {selectedProject.architectureDiagram && selectedProject.architectureDiagram.length > 0 && (
                  <div>
                    <h4 className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#6de4d4] mb-3 flex items-center gap-2">
                      <Layers className="w-3.5 h-3.5" />
                      SYSTEM PIPELINE LAYERS
                    </h4>
                    <div className="space-y-2">
                      {selectedProject.architectureDiagram.map((layer, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#131319] border border-[#f4f0e8]/[0.08] font-mono text-xs text-[#f4f0e8]"
                        >
                          <span>{layer}</span>
                          <span className="text-[10px] text-[#d8b982]">LAYER 0{idx + 1}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h4 className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#d8b982] mb-3">
                    KEY ACHIEVEMENTS &amp; CAPABILITIES
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.keyHighlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-[#cfc9bd]">
                        <CheckCircle2 className="w-4 h-4 text-[#6de4d4] mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-[#f4f0e8]/[0.08] flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.techStack.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-full bg-[#15151b] border border-[#f4f0e8]/[0.08] font-mono text-[10px] text-[#9c978d]"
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
                    className="btn-gold-solid"
                  >
                    <span>Open Live Deployment</span>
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
