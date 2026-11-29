import React from 'react';
import { Award, GraduationCap } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <section id="education" aria-labelledby="aud-05-heading" className="p-6 sm:p-10">
      {/* Section Reference Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 mb-8 border-b border-slate-200">
        <div>
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-indigo-600 font-bold flex items-center gap-2">
            <GraduationCap size={14} className="text-cyan-600" />
            <span>REF // AUD-05 · ACADEMIC CREDENTIALS</span>
          </div>
          <h2
            id="aud-05-heading"
            className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-[-0.03em] mt-1"
          >
            AUD-05 Education
          </h2>
        </div>
        <div className="font-mono text-xs uppercase tracking-[0.12em] text-slate-500">
          ACADEMIC &amp; NATIONAL EXAM RECORD
        </div>
      </div>

      {/* Primary B.Tech 3D Card */}
      <div className="space-y-5">
        <div className="tech-card-3d rounded-2xl border border-indigo-200/90 bg-gradient-to-br from-white to-indigo-50/40 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-indigo-600 font-bold">
              DEGREE // 2022 – 2026 · 94.5% AGGREGATE
            </div>
            <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              B.Tech, Artificial Intelligence &amp; Data Science
            </h3>
            <p className="font-sans text-[17px] text-slate-600 leading-[1.6]">
              Dr. Akhilesh Das Gupta Institute of Professional Studies (GGSIPU), New Delhi.
            </p>
          </div>
          <div className="self-start md:self-center">
            <span className="verified-stamp">VERIFIED · 94.5%</span>
          </div>
        </div>

        {/* GATE 2026 & UGC NET 3D Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="tech-card-3d rounded-2xl border border-cyan-200/90 bg-white p-6 flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-cyan-700 font-bold flex items-center gap-1.5">
                <Award size={13} />
                <span>EXAM-01 // NATIONAL QUALIFICATION</span>
              </div>
              <div className="font-display text-2xl font-bold text-slate-900 mt-1">
                Qualified GATE 2026
              </div>
              <div className="font-mono text-xs text-slate-600 mt-1">
                Artificial Intelligence &amp; Data Science (DA)
              </div>
            </div>
            <span className="verified-stamp-plain">VERIFIED</span>
          </div>

          <div className="tech-card-3d rounded-2xl border border-indigo-200/90 bg-white p-6 flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-indigo-600 font-bold flex items-center gap-1.5">
                <Award size={13} />
                <span>EXAM-02 // NATIONAL QUALIFICATION</span>
              </div>
              <div className="font-display text-2xl font-bold text-slate-900 mt-1">
                Qualified UGC NET
              </div>
              <div className="font-mono text-xs text-slate-600 mt-1">
                Computer Science &amp; Applications
              </div>
            </div>
            <span className="verified-stamp-plain">VERIFIED</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
