import React from 'react';
import { Award, CheckCircle2, GraduationCap, ShieldCheck } from 'lucide-react';
import { PersonaType } from '../pages/HomePage';

interface EducationProps {
  inspectMode?: boolean;
  activePersona?: PersonaType;
}

export const Education: React.FC<EducationProps> = ({
  inspectMode = false,
  activePersona = 'all',
}) => {
  const isRecruiterHighlight = activePersona === 'recruiter';

  return (
    <section id="education" className="relative py-6">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        {/* Figma Section Label */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[#0D99FF]">
            <span>Frame 06 // Academic_&_National_Merit_Badges</span>
            <span className="rounded bg-[#0D99FF]/10 px-1.5 py-0.5 text-[10px] text-[#0D99FF]">
              Auto-Layout · 3 Columns
            </span>
          </div>
          <span className="font-mono text-[10px] text-[#6E6E73]">
            GGSIPU (2022–2026) · GATE 2026 · UGC NET
          </span>
        </div>

        {/* Figma Blue Selection Box */}
        <div
          className={`figma-selection-box relative bg-white p-6 sm:p-8 transition-all ${
            isRecruiterHighlight ? 'ring-4 ring-[#F24822]/25' : ''
          }`}
        >
          {/* 4 Corner Handles */}
          <div className="figma-handle -left-1.5 -top-1.5" />
          <div className="figma-handle -right-1.5 -top-1.5" />
          <div className="figma-handle -bottom-1.5 -left-1.5" />
          <div className="figma-handle -bottom-1.5 -right-1.5" />

          {/* Header */}
          <div className="mb-6 flex flex-col justify-between gap-4 border-b border-black/10 pb-5 md:flex-row md:items-end">
            <div>
              <div className="mb-1.5 flex items-center gap-2">
                <span className="rounded bg-[#0D99FF]/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0D99FF]">
                  06 · CREDENTIALS & MERIT
                </span>
                {isRecruiterHighlight && (
                  <span className="rounded bg-[#F24822] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                    ★ Recruiter Focus
                  </span>
                )}
              </div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#1E1E1E] sm:text-3xl">
                Academic Distinction & National Qualifications
              </h2>
            </div>

            {inspectMode && (
              <div className="rounded border border-[#0D99FF]/30 bg-[#0D99FF]/5 px-2.5 py-1 font-mono text-[10px] text-[#0D99FF]">
                grid-template-columns: repeat(3, minmax(0, 1fr)) · gap: 16px
              </div>
            )}
          </div>

          {/* 3 Cards Grid */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {/* B.Tech Card */}
            <div className="relative flex flex-col justify-between rounded border border-black/15 bg-[#FAFAFC] p-5 transition-colors hover:border-[#0D99FF]">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded bg-[#0D99FF]/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[#0D99FF]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    DEGREE // 2022 – 2026
                  </span>
                  <span className="rounded bg-[#14AE5C]/15 px-2 py-0.5 font-mono text-[11px] font-bold text-[#14AE5C]">
                    94.5% AGGREGATE
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-[#1E1E1E]">
                  B.Tech in Artificial Intelligence & Data Science
                </h3>
                <p className="mt-1 font-mono text-[11px] text-[#6E6E73]">
                  Guru Gobind Singh Indraprastha University (GGSIPU), New Delhi
                </p>

                <p className="mt-3 text-xs leading-relaxed text-[#4A4A4F]">
                  Graduated with distinction (94.5%). Coursework & research focused on Machine Learning, Database Management Systems, Statistical Anomaly Detection, and Geospatial Analytics.
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-black/10 pt-3">
                {['94.5% Score', 'Top University Ranker', 'AI & DS Major'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-black/10 bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-[#1E1E1E]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* GATE 2026 Card */}
            <div className="relative flex flex-col justify-between rounded border border-black/15 bg-[#FAFAFC] p-5 transition-colors hover:border-[#9747FF]">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded bg-[#9747FF]/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[#9747FF]">
                    <Award className="h-3.5 w-3.5" />
                    NATIONAL EXAM // 2026
                  </span>
                  <span className="inline-flex items-center gap-1 rounded bg-[#14AE5C]/15 px-2 py-0.5 font-mono text-[10px] font-bold text-[#14AE5C]">
                    <CheckCircle2 className="h-3 w-3" />
                    QUALIFIED
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-[#1E1E1E]">
                  GATE 2026 — Data Science & Artificial Intelligence (DA)
                </h3>
                <p className="mt-1 font-mono text-[11px] text-[#6E6E73]">
                  Graduate Aptitude Test in Engineering · IIT / National Standard
                </p>

                <p className="mt-3 text-xs leading-relaxed text-[#4A4A4F]">
                  Qualified the national-level competitive examination testing probability, statistics, linear algebra, machine learning algorithms, database warehousing, and Python programming.
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-black/10 pt-3">
                {['Probability & Stats', 'Linear Algebra', 'ML & DBMS'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-black/10 bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-[#1E1E1E]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* UGC NET Card */}
            <div className="relative flex flex-col justify-between rounded border border-black/15 bg-[#FAFAFC] p-5 transition-colors hover:border-[#14AE5C]">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded bg-[#14AE5C]/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[#14AE5C]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    NATIONAL ELIGIBILITY
                  </span>
                  <span className="inline-flex items-center gap-1 rounded bg-[#14AE5C]/15 px-2 py-0.5 font-mono text-[10px] font-bold text-[#14AE5C]">
                    <CheckCircle2 className="h-3 w-3" />
                    QUALIFIED
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-[#1E1E1E]">
                  UGC NET — Computer Science & Applications
                </h3>
                <p className="mt-1 font-mono text-[11px] text-[#6E6E73]">
                  University Grants Commission · National Testing Agency (NTA)
                </p>

                <p className="mt-3 text-xs leading-relaxed text-[#4A4A4F]">
                  Qualified national eligibility for Assistant Professorship and Academic Research in Computer Science, validating deep pedagogical and theoretical mastery across core CS subjects.
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-black/10 pt-3">
                {['Research Aptitude', 'Algorithms & OS', 'Higher Ed Certified'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-black/10 bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-[#1E1E1E]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
