import React, { useState } from 'react';
import { Briefcase, Award, GraduationCap, Camera, ChevronLeft, ChevronRight } from 'lucide-react';
import { EXPERIENCE_DATA, EDUCATION_DATA, ACHIEVEMENTS_DATA } from '../../data/portfolioData';
import { audioEngine } from '../../utils/audioEngine';

const cleanOrg = (org: string) => org.replace(/\s*\(Placeholder\)\s*/gi, '').trim();

const REAL_PHOTOS = [
  {
    id: 'coastal',
    label: '01 · Coastal',
    title: 'Chittagong Coastline',
    src: 'about-sakib.png',
    pos: 'object-[50%_20%]',
  },
  {
    id: 'suit',
    label: '02 · Formal',
    title: 'Monochrome Suit',
    src: 'sakib-bw-suit.png',
    pos: 'object-[50%_15%]',
  },
  {
    id: 'golden',
    label: '03 · Golden Hour',
    title: 'Outdoors Portrait',
    src: 'contact-sakib.jpg',
    pos: 'object-[50%_18%]',
  },
  {
    id: 'night',
    label: '04 · Nocturne',
    title: 'Night Drive',
    src: 'car-contact.jpg',
    pos: 'object-[50%_28%]',
  },
];

const LedgerSection: React.FC = () => {
  const [photoIdx, setPhotoIdx] = useState(0);
  const activePhoto = REAL_PHOTOS[photoIdx];

  const cycle = (dir: number) => {
    audioEngine.playClick();
    setPhotoIdx((prev) => (prev + dir + REAL_PHOTOS.length) % REAL_PHOTOS.length);
  };

  return (
    <section
      id="ledger"
      className="w-full py-24 sm:py-32 px-5 md:px-10 max-w-[1380px] mx-auto border-t border-white/[0.07] relative z-10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 mb-14 border-b border-white/[0.08]">
        <div>
          <p className="font-mono text-[11px] tracking-[0.26em] uppercase eyebrow-ember mb-3">
            03 // CREDENTIALS &amp; IDENTITY
          </p>
          <h2 className="font-display font-extrabold text-[clamp(2.3rem,5vw,4.4rem)] leading-[0.98] tracking-[-0.035em]">
            <span className="living-aura living-aura--white">
              <span className="living-text glow-white-text">The Person</span>
            </span>{' '}
            <span className="living-aura living-aura--sapphire">
              <span className="living-text text-gradient-sapphire">&amp; Track Record.</span>
            </span>
          </h2>
        </div>
        <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-white/45 md:text-right">
          IIUC B.SC. CSE · 8TH SEMESTER · CGPA &gt; 3.00
        </p>
      </div>

      {/* Authentic Unedited Real Portrait Spotlight */}
      <div className="scrolly-glass rounded-3xl p-6 sm:p-8 mb-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/4.6] w-full max-w-[380px] mx-auto rounded-2xl overflow-hidden bg-[#09090d] border border-white/12">
            {REAL_PHOTOS.map((photo, idx) => (
              <img
                key={photo.id}
                src={`${import.meta.env.BASE_URL}${photo.src}`}
                alt={`Abdullah Al Sakib — ${photo.title}`}
                decoding="async"
                className={`absolute inset-0 w-full h-full object-cover ${photo.pos} transition-opacity duration-300 ${
                  idx === photoIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              />
            ))}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
              style={{
                background: 'linear-gradient(to top, rgba(9,9,13,0.92) 0%, transparent 100%)',
              }}
            />
            <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#38bdf8]">
                  REAL CAMERA · UNEDITED
                </p>
                <p className="font-display font-bold text-base text-white">{activePhoto.title}</p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => cycle(-1)}
                  aria-label="Previous real photo"
                  className="w-8 h-8 rounded-full bg-black/70 border border-white/20 hover:border-[#38bdf8] flex items-center justify-center text-white active:scale-95"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => cycle(1)}
                  aria-label="Next real photo"
                  className="w-8 h-8 rounded-full bg-black/70 border border-white/20 hover:border-[#ff5a1f] flex items-center justify-center text-white active:scale-95"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 mt-3 max-w-[380px] mx-auto">
            {REAL_PHOTOS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setPhotoIdx(idx);
                }}
                className={`flex-1 py-1.5 px-2 rounded-xl font-mono text-[10px] border transition-colors active:scale-95 ${
                  idx === photoIdx
                    ? 'bg-[#ff5a1f]/20 border-[#ff5a1f]/60 text-white'
                    : 'bg-white/[0.04] border-white/10 text-white/55 hover:text-white'
                }`}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-5">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] uppercase text-[#fb923c]">
            <Camera className="w-3.5 h-3.5" />
            <span>BEHIND THE CODE</span>
          </div>
          <h3 className="font-display font-extrabold text-2xl sm:text-4xl leading-tight tracking-[-0.03em]">
            <span className="glow-white-soft">Computer science foundations paired with</span>{' '}
            <span className="living-aura living-aura--ember">
              <span className="living-text text-gradient-ember">product speed.</span>
            </span>
          </h3>
          <p className="text-sm sm:text-base text-white/75 leading-relaxed">
            I&apos;m <strong className="text-white">Abdullah Al Sakib</strong>, a final-semester Computer Science &amp; Engineering undergraduate at International Islamic University Chittagong (IIUC). I combine core systems knowledge in C++, Python, and PostgreSQL with modern React 19, TypeScript, and Google Gemini RAG pipelines to ship practical, reliable software.
          </p>
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/[0.08]">
            <div>
              <div className="font-display font-extrabold text-2xl sm:text-3xl text-white">8th</div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-white/50 mt-0.5">CSE Semester</div>
            </div>
            <div>
              <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#38bdf8]">&gt; 3.00</div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-white/50 mt-0.5">B.Sc. CGPA</div>
            </div>
            <div>
              <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#fb923c]">3 Live</div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-white/50 mt-0.5">Shipped Apps</div>
            </div>
          </div>
        </div>
      </div>

      {/* Experience & Academic Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6 space-y-5">
          <div className="flex items-center gap-2.5">
            <Briefcase className="w-4 h-4 text-[#ff5a1f]" />
            <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-white/90">
              Engineering Experience
            </h3>
          </div>

          {EXPERIENCE_DATA.map((exp) => (
            <div key={exp.id} className="scrolly-glass rounded-3xl p-6">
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
                  <li key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/70 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] mt-2 flex-shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.08]">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.09] font-mono text-[10px] text-white/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="w-4 h-4 text-[#38bdf8]" />
            <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-white/90">
              Academic Distinction &amp; Honors
            </h3>
          </div>

          {EDUCATION_DATA.map((edu, idx) => {
            const honor = ACHIEVEMENTS_DATA[idx];
            return (
              <div
                key={edu.id}
                className={`scrolly-glass rounded-3xl p-5 sm:p-6 relative overflow-hidden ${
                  edu.isCurrent ? 'border-[#38bdf8]/45' : ''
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
                    <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/50">
                      {edu.yearHint || 'VERIFIED'}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-[#ff5a1f]/35 font-mono text-[11px] font-semibold text-[#fdba74]">
                    <Award className="w-3 h-3 text-[#ff5a1f]" />
                    {honor ? honor.grade : edu.grade}
                  </span>
                </div>
                <h4 className="font-display font-bold text-lg text-white">{edu.exam}</h4>
                <p className="text-xs sm:text-sm text-[#38bdf8] mt-0.5 mb-2">{edu.institution}</p>
                <p className="text-xs text-white/65 leading-relaxed">{edu.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LedgerSection;
