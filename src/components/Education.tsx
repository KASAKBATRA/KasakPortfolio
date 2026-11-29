import React from 'react';
import { Award, GraduationCap, CheckCircle2 } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <section id="education" aria-labelledby="education-heading" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/[0.08] font-mono text-xs uppercase tracking-wider text-[#FF5436] font-semibold mb-3 shadow-sm">
              <GraduationCap size={12} />
              <span>05 // EDUCATION &amp; HONORS</span>
            </div>
            <h2
              id="education-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold text-[#121316] tracking-[-0.03em]"
            >
              Academic{' '}
              <span className="font-serif italic font-normal text-[#FF5436]">
                pedigree &amp; merit.
              </span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Primary Degree Card (7 Cols) */}
          <div className="wop-card lg:col-span-7 rounded-3xl p-7 sm:p-9 bg-white flex flex-col justify-between space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full bg-[#FAF8F5] border border-black/10 font-mono text-xs font-bold text-[#121316]">
                2022 – 2026 · GGSIPU NEW DELHI
              </span>
              <span className="px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 font-mono text-xs font-bold text-emerald-700">
                94.5% AGGREGATE
              </span>
            </div>

            <div>
              <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-[#121316] tracking-tight">
                B.Tech in Artificial Intelligence &amp; Data Science
              </h3>
              <p className="text-base text-[#3F3F46] mt-2">
                Dr. Akhilesh Das Gupta Institute of Professional Studies (ADGITM), Guru Gobind Singh Indraprastha University.
              </p>
            </div>

            <div className="pt-4 border-t border-black/[0.06] flex flex-wrap gap-3 font-mono text-xs text-[#3F3F46]">
              <span>✦ EPAM Scholar (2024–25)</span>
              <span>·</span>
              <span>✦ Distinction Holder</span>
              <span>·</span>
              <span>✦ NSS Graphics Head</span>
            </div>
          </div>

          {/* National Competitive Qualifications (5 Cols) */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-5">
            <div className="wop-card rounded-3xl p-6 bg-white flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 font-mono text-xs uppercase text-[#FF5436] font-bold">
                  <Award size={14} />
                  <span>NATIONAL EXAM · 01</span>
                </div>
                <h3 className="font-display text-2xl font-extrabold text-[#121316]">
                  Qualified GATE 2026
                </h3>
                <p className="text-sm text-[#3F3F46]">
                  Artificial Intelligence &amp; Data Science (DA) Paper
                </p>
              </div>
              <CheckCircle2 size={22} className="text-emerald-600 flex-shrink-0" />
            </div>

            <div className="wop-card rounded-3xl p-6 bg-white flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 font-mono text-xs uppercase text-indigo-600 font-bold">
                  <Award size={14} />
                  <span>NATIONAL EXAM · 02</span>
                </div>
                <h3 className="font-display text-2xl font-extrabold text-[#121316]">
                  Qualified UGC NET
                </h3>
                <p className="text-sm text-[#3F3F46]">
                  Computer Science &amp; Applications (Assistant Professorship Eligible)
                </p>
              </div>
              <CheckCircle2 size={22} className="text-emerald-600 flex-shrink-0" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
