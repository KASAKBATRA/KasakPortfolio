import React from 'react';

const Education: React.FC = () => {
  return (
    <section
      id="education"
      aria-labelledby="aud-05-heading"
      className="py-16 sm:py-24 border-b-2 border-[#111827]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Section Reference Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 mb-8 border-b-2 border-[#111827]">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#7A1F2B] font-bold">
              REF // AUD-05
            </div>
            <h2
              id="aud-05-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-[-0.03em] uppercase mt-1"
            >
              AUD-05 Education
            </h2>
          </div>
          <div className="font-mono text-xs uppercase tracking-[0.12em] text-[#374151]">
            ACADEMIC &amp; NATIONAL EXAM RECORD
          </div>
        </div>

        {/* Academic Ledger Box */}
        <div className="border-2 border-[#111827] bg-[#F4F1EA] divide-y divide-[#111827]">
          {/* Primary Degree Row */}
          <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#7A1F2B] font-bold">
                DEGREE // 2022 – 2026 · 94.5% AGGREGATE
              </div>
              <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">
                B.Tech, Artificial Intelligence &amp; Data Science
              </h3>
              <p className="font-sans text-[17px] text-[#1F2937] leading-[1.6]">
                Dr. Akhilesh Das Gupta Institute of Professional Studies (GGSIPU), New Delhi.
              </p>
            </div>
            <div className="self-start md:self-center">
              <span className="verified-stamp">VERIFIED</span>
            </div>
          </div>

          {/* GATE 2026 & UGC NET Rows */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#111827]">
            <div className="p-6 flex items-start justify-between gap-4">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#7A1F2B] font-bold">
                  EXAM-01 // NATIONAL QUALIFICATION
                </div>
                <div className="font-display text-2xl font-bold text-[#111827] mt-1">
                  Qualified GATE 2026
                </div>
                <div className="font-mono text-xs text-[#374151] mt-1">
                  Artificial Intelligence &amp; Data Science (DA)
                </div>
              </div>
              <span className="verified-stamp-plain">VERIFIED</span>
            </div>

            <div className="p-6 flex items-start justify-between gap-4">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#7A1F2B] font-bold">
                  EXAM-02 // NATIONAL QUALIFICATION
                </div>
                <div className="font-display text-2xl font-bold text-[#111827] mt-1">
                  Qualified UGC NET
                </div>
                <div className="font-mono text-xs text-[#374151] mt-1">
                  Computer Science &amp; Applications
                </div>
              </div>
              <span className="verified-stamp-plain">VERIFIED</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
