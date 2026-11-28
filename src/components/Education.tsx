import React from 'react';

const Education: React.FC = () => {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-20 sm:py-28 border-b border-[var(--border-hairline)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Section Heading (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#E4472B] font-semibold">
              05 — EDUCATION
            </div>
            <h2
              id="education-heading"
              className="font-serif text-4xl sm:text-5xl font-normal text-[var(--text-primary)] tracking-[-0.025em] leading-[1.05]"
            >
              Academic Standing.
            </h2>
            <p className="text-[16px] text-[var(--text-muted-readable)] leading-relaxed pt-1">
              Undergraduate specialization in Artificial Intelligence &amp; Data Science and national examination qualifications.
            </p>
          </div>

          {/* Right Column: Editorial Degree & Examination Ledger (8 cols) */}
          <div className="lg:col-span-8 border-t border-[var(--border-hairline)]">
            {/* Primary Degree Row */}
            <div className="py-8 border-b border-[var(--border-hairline)]">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted-readable)]">
                <span className="text-[#E4472B] font-semibold">2022 – 2026 · NEW DELHI</span>
                <span className="px-2 py-0.5 bg-[#E8B33B] text-[#141414] font-semibold">
                  94.5% AGGREGATE
                </span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl text-[var(--text-primary)] tracking-tight mt-3">
                B.Tech, Artificial Intelligence &amp; Data Science
              </h3>

              <div className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-muted-readable)] mt-1.5">
                Dr. Akhilesh Das Gupta Institute of Professional Studies (GGSIPU)
              </div>

              <p className="text-[17.5px] leading-[1.62] text-[var(--text-secondary)] max-w-[65ch] mt-3">
                Graduated with distinction (94.5%), focusing on statistical machine learning, database management systems, computer vision, and large-scale data engineering.
              </p>
            </div>

            {/* National Competitive Qualifications Sub-Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
              <div className="py-6 sm:pr-6">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A8577]">
                  GRADUATE APTITUDE TEST IN ENGINEERING
                </div>
                <div className="font-serif text-2xl text-[var(--text-primary)] mt-1">
                  GATE 2026 Qualified
                </div>
                <div className="font-mono text-xs text-[var(--text-muted-readable)] mt-1">
                  Artificial Intelligence &amp; Data Science (DA)
                </div>
              </div>

              <div className="py-6 sm:pl-6">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A8577]">
                  UNIVERSITY GRANTS COMMISSION
                </div>
                <div className="font-serif text-2xl text-[var(--text-primary)] mt-1">
                  UGC NET Qualified
                </div>
                <div className="font-mono text-xs text-[var(--text-muted-readable)] mt-1">
                  Computer Science &amp; Applications
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
