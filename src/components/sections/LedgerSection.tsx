import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Award, GraduationCap } from 'lucide-react';
import { EXPERIENCE_DATA, EDUCATION_DATA, ACHIEVEMENTS_DATA } from '../../data/portfolioData';

const atelierEase = [0.16, 1, 0.3, 1] as const;

const cleanOrg = (org: string) => org.replace(/\s*\(Placeholder\)\s*/gi, '').trim();

const LedgerSection: React.FC = () => {
  return (
    <section
      id="ledger"
      className="w-full py-28 sm:py-36 px-5 md:px-10 max-w-[1440px] mx-auto border-t border-[#f4f0e8]/[0.08] relative z-10"
    >
      {/* Masthead */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 mb-16 border-b border-[#f4f0e8]/[0.08]">
        <div>
          <p className="font-mono text-[11px] tracking-[0.26em] uppercase text-[#d8b982] mb-3">
            04 // EXPERIENCE &amp; ACADEMIC CREDENTIALS
          </p>
          <h2 className="font-serif text-[clamp(2.6rem,5.5vw,4.8rem)] leading-[0.95] tracking-[-0.03em] text-[#f4f0e8]">
            The Chronological <span className="italic text-[#d8b982]">Ledger.</span>
          </h2>
        </div>
        <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#615d56] md:text-right">
          ENGINEERING TRACK &amp; DISTINCTIONS<br />
          CHITTAGONG // IIUC
        </p>
      </div>

      {/* Two-Column Architectural Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Experience & Engineering Leadership (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="flex items-center gap-2.5 mb-2">
            <Briefcase className="w-4 h-4 text-[#d8b982]" />
            <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-[#f4f0e8]">
              Engineering Experience
            </h3>
          </div>

          <div className="space-y-5">
            {EXPERIENCE_DATA.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.75, delay: idx * 0.08, ease: atelierEase }}
                className="atelier-panel rounded-3xl p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-[#d8b982]/12 border border-[#d8b982]/30 font-mono text-[10px] tracking-wider uppercase text-[#f2dab0]">
                    {exp.type}
                  </span>
                  <span className="font-mono text-xs text-[#9c978d]">{exp.period}</span>
                </div>

                <h4 className="font-serif text-2xl sm:text-3xl text-[#f4f0e8] leading-snug mb-1">
                  {exp.role}
                </h4>
                <p className="font-sans text-xs sm:text-sm text-[#d8b982] mb-4">
                  {cleanOrg(exp.organization)}
                </p>

                <ul className="space-y-2 mb-5">
                  {exp.description.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#a59f94] leading-relaxed"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#6de4d4] mt-2 flex-shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#f4f0e8]/[0.07]">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full bg-[#0a0a0e] border border-[#f4f0e8]/[0.07] font-mono text-[10px] text-[#9c978d]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: Academic Timeline & Honors Roll (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="flex items-center gap-2.5 mb-2">
            <GraduationCap className="w-4 h-4 text-[#6de4d4]" />
            <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-[#f4f0e8]">
              Academic Distinction &amp; Honors
            </h3>
          </div>

          <div className="space-y-4">
            {EDUCATION_DATA.map((edu, idx) => {
              const matchingHonor = ACHIEVEMENTS_DATA[idx];
              return (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.75, delay: idx * 0.07, ease: atelierEase }}
                  className={`atelier-panel rounded-3xl p-6 relative overflow-hidden ${
                    edu.isCurrent ? 'border-[#d8b982]/40' : ''
                  }`}
                >
                  {edu.isCurrent && (
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#d8b982] via-[#6de4d4] to-transparent" />
                  )}

                  <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2">
                      {edu.isCurrent ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#6de4d4]/12 border border-[#6de4d4]/30 font-mono text-[10px] uppercase tracking-wider text-[#6de4d4]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#6de4d4] animate-pulse" />
                          CURRENTLY PURSUING
                        </span>
                      ) : (
                        <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#9c978d]">
                          {edu.yearHint || 'VERIFIED RECORD'}
                        </span>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#14141a] border border-[#d8b982]/30 font-mono text-[11px] font-semibold text-[#f2dab0]">
                      <Award className="w-3 h-3 text-[#d8b982]" />
                      {matchingHonor ? matchingHonor.grade : edu.grade}
                    </span>
                  </div>

                  <h4 className="font-serif text-xl sm:text-2xl text-[#f4f0e8] leading-snug">
                    {edu.exam}
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-[#d8b982] mt-0.5 mb-2">
                    {edu.institution}
                  </p>
                  <p className="font-sans text-xs text-[#9c978d] leading-relaxed">
                    {edu.description}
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

export default LedgerSection;
