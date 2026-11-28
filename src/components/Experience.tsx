import React from 'react';

interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  tags: string[];
  isCurrent?: boolean;
}

const experiences: ExperienceEntry[] = [
  {
    id: 'cag-yp',
    role: 'Young Professional',
    organization: 'Office of the Comptroller & Auditor General of India (CAG)',
    period: 'Sep 2026 – Present',
    location: 'New Delhi',
    summary:
      'Working in data analytics and remote audit across public-sector datasets, designing anomaly detection workflows and analytical reporting pipelines using SQL and Python.',
    tags: ['Data Analytics', 'Remote Audit', 'Anomaly Detection', 'SQL', 'Python'],
    isCurrent: true,
  },
  {
    id: 'dics-faculty',
    role: 'Software Faculty',
    organization: 'Delhi Institute of Computer Science',
    period: 'Jul – Sep 2026',
    location: 'New Delhi',
    summary:
      'Taught core computer science curricula and practical programming laboratories across Python, Machine Learning, Data Structures & Algorithms (DSA), and Database Management Systems (DBMS).',
    tags: ['Python', 'ML', 'DSA', 'DBMS'],
  },
  {
    id: 'cag-intern',
    role: 'Data Analytics Intern',
    organization: 'Office of the Comptroller & Auditor General of India (CAG)',
    period: 'Jan – Jul 2026',
    location: 'New Delhi',
    summary:
      'Engineered automated KNIME audit workflows for large-scale data validation, built REST APIs for NREGA and GeM datasets, and integrated cloud storage pipelines with AWS S3.',
    tags: ['KNIME Audit Workflows', 'REST APIs (NREGA & GeM)', 'AWS S3 Integration'],
  },
];

const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-20 sm:py-28 border-b border-[var(--border-hairline)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Section Title Column (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#E4472B] font-semibold">
              01 — EXPERIENCE
            </div>
            <h2
              id="experience-heading"
              className="font-serif text-4xl sm:text-5xl font-normal text-[var(--text-primary)] tracking-[-0.025em] leading-[1.05]"
            >
              Audit &amp; Teaching Chronicle.
            </h2>
            <p className="text-[16px] text-[var(--text-muted-readable)] leading-relaxed pt-1">
              Public-sector data analytics, remote audit engineering, and technical instruction.
            </p>
          </div>

          {/* Right Vertical Timeline Column (8 cols) with Thin Rule & Tomato Red Dot Markers */}
          <div className="lg:col-span-8">
            <div className="relative pl-7 sm:pl-10 border-l border-[var(--border-hairline)] space-y-14">
              {experiences.map((exp) => (
                <article key={exp.id} className="relative group">
                  {/* Tomato Red Timeline Dot Marker */}
                  <span
                    className={`absolute -left-[33px] sm:-left-[45px] top-2 w-2.5 h-2.5 rounded-full bg-[#E4472B] ring-4 ring-[var(--bg-canvas)]`}
                    aria-hidden="true"
                  />

                  {/* Dates & Organization in Monospace */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-muted-readable)]">
                    <span className="text-[#E4472B] font-semibold">{exp.period}</span>
                    <span>—</span>
                    <span>{exp.organization}</span>
                  </div>

                  {/* Role Title in Display Serif */}
                  <h3 className="font-serif text-2xl sm:text-3xl text-[var(--text-primary)] tracking-tight mt-2">
                    {exp.role}
                  </h3>

                  {/* Readable Body Paragraph (~68ch max width) */}
                  <p className="text-[17.5px] leading-[1.62] text-[var(--text-secondary)] max-w-[66ch] mt-3">
                    {exp.summary}
                  </p>

                  {/* Monospace Metadata Tags */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-4 font-mono text-xs uppercase tracking-[0.1em] text-[var(--text-muted-readable)]">
                    {exp.tags.map((tag, idx) => (
                      <React.Fragment key={tag}>
                        <span>{tag}</span>
                        {idx < exp.tags.length - 1 && (
                          <span className="text-[#E8B33B]" aria-hidden="true">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;