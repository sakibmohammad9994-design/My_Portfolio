import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Award, GraduationCap } from 'lucide-react';
import { EXPERIENCE_DATA, EDUCATION_DATA, ACHIEVEMENTS_DATA } from '../../data/portfolioData';

const cinemaEase = [0.16, 1, 0.3, 1] as const;

const cleanOrg = (org: string) => org.replace(/\s*\(Placeholder\)\s*/gi, '').trim();

const LedgerSection: React.FC = () => {
  return (
    <section
      id="ledger"
      className="w-full py-28 sm:py-36 px-5 md:px-10 max-w-[1380px] mx-auto border-t border-white/[0.07] relative z-10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 mb-14 border-b border-white/[0.08]">
        <div>
          <p className="font-mono text-[11px] tracking-[0.26em] uppercase text-[#fb923c] mb-3">
            03 // EXPERIENCE &amp; EDUCATION
          </p>
          <h2 className="font-display font-extrabold text-[clamp(2.3rem,5vw,4.4rem)] leading-[0.98] tracking-[-0.035em] text-white">
            Credentials <span className="text-gradient-sapphire">&amp; Track Record.</span>
          </h2>
        </div>
        <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-white/45 md:text-right">
          IIUC B.SC. CSE · 8TH SEMESTER · CGPA &gt; 3.00
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Experience Column */}
        <div className="lg:col-span-6 space-y-5">
          <div className="flex items-center gap-2.5">
            <Briefcase className="w-4 h-4 text-[#ff5a1f]" />
            <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-white/85">
              Engineering Experience
            </h3>
          </div>

          {EXPERIENCE_DATA.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.65, delay: idx * 0.07, ease: cinemaEase }}
              className="scrolly-glass rounded-3xl p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-full bg-[#ff5a1f]/15 border border-[#ff5a1f]/35 font-mono text-[10px] tracking-wider uppercase text-[#fdba74]">
                  {exp.type}
                </span>
                <span className="font-mono text-xs text-white/55">{exp.period}</span>
              </div>

              <h4 className="font-display font-bold text-xl text-white mb-1">{exp.role}</h4>
              <p className="text-xs sm:text-sm text-[#38bdf8] mb-4">{cleanOrg(exp.organization)}</p>

              <ul className="space-y-2 mb-5">
                {exp.description.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/65 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] mt-2 flex-shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.07]">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[10px] text-white/65"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Academic Column */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="w-4 h-4 text-[#38bdf8]" />
            <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-white/85">
              Academic Distinction &amp; Honors
            </h3>
          </div>

          {EDUCATION_DATA.map((edu, idx) => {
            const honor = ACHIEVEMENTS_DATA[idx];
            return (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.6, delay: idx * 0.06, ease: cinemaEase }}
                className={`scrolly-glass rounded-3xl p-5 sm:p-6 relative overflow-hidden ${
                  edu.isCurrent ? 'border-[#38bdf8]/40' : ''
                }`}
              >
                {edu.isCurrent && (
                  <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#38bdf8] via-white/60 to-[#ff5a1f]" />
                )}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  {edu.isCurrent ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#38bdf8]/15 border border-[#38bdf8]/35 font-mono text-[10px] uppercase tracking-wider text-[#bae6fd]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] animate-pulse" />
                      8TH SEMESTER FINALIST
                    </span>
                  ) : (
                    <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/45">
                      {edu.yearHint || 'VERIFIED'}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-[#ff5a1f]/30 font-mono text-[11px] font-semibold text-[#fdba74]">
                    <Award className="w-3 h-3 text-[#ff5a1f]" />
                    {honor ? honor.grade : edu.grade}
                  </span>
                </div>
                <h4 className="font-display font-bold text-lg text-white">{edu.exam}</h4>
                <p className="text-xs sm:text-sm text-[#38bdf8] mt-0.5 mb-2">{edu.institution}</p>
                <p className="text-xs text-white/60 leading-relaxed">{edu.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LedgerSection;
