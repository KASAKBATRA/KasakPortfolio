import React, { useState } from 'react';
import { ArrowUpRight, Calendar, MapPin } from 'lucide-react';

interface ExperienceItem {
  number: string;
  id: string;
  role: string;
  organization: string;
  period: string;
  isCurrent?: boolean;
  location: string;
  summary: string;
  bullets: string[];
  skills: string[];
  link?: string;
}

const experiences: ExperienceItem[] = [
  {
    number: '01',
    id: 'cag-yp',
    role: 'Young Professional',
    organization: 'Office of the Comptroller & Auditor General of India (CAG)',
    period: 'Sep 2026 – Present',
    isCurrent: true,
    location: 'New Delhi, India',
    summary: 'Spearheading data analytics and remote audit pipelines across sovereign auditing frameworks.',
    bullets: [
      'Working on data analytics and remote audit, supporting data-driven audit activities and analytical reporting.',
      'Applying SQL, Python and data analytics techniques to analyse datasets and generate audit insights.',
      'Collaborating with audit inspection teams to isolate risk indicators and automate telemetry reconciliations.'
    ],
    skills: ['SQL', 'Python', 'Remote Audit', 'Data Analytics', 'Risk Modeling', 'Analytical Reporting'],
    link: 'https://cag.gov.in/'
  },
  {
    number: '02',
    id: 'dics-faculty',
    role: 'Software Faculty',
    organization: 'Delhi Institute of Computer Science',
    period: 'Jul 2026 – Sep 2026',
    location: 'Delhi, India',
    summary: 'Instructed 150+ students in core computational curricula, machine learning pipelines, and system architecture.',
    bullets: [
      'Trained students in Python, C, C++, Java, SQL, Data Analytics and Programming Fundamentals.',
      'Taught Data Science, Machine Learning, Data Structures and Algorithms, Internet of Things, Operating Systems and Database concepts through lectures and practical sessions.',
      'Conducted live coding labs and evaluated end-to-end student capstone machine learning projects.'
    ],
    skills: ['Python', 'Data Science', 'Machine Learning', 'DSA', 'SQL', 'Java', 'IoT', 'DBMS'],
    link: 'https://dicsindia.in/'
  },
  {
    number: '03',
    id: 'cag-intern',
    role: 'Data Analytics Intern',
    organization: 'Office of the Comptroller & Auditor General of India',
    period: 'Jan 2026 – Jul 2026',
    location: 'New Delhi, India',
    summary: 'Architected automated audit pipelines, ETL workflows, and evaluated multimodal AI systems for national welfare registries.',
    bullets: [
      'Developed KNIME workflows for audit analytics: data validation, anomaly detection, duplicate identification and record reconciliation.',
      'Built REST APIs for NREGA and GeM data integration, automating data transfer between databases and AWS S3.',
      'Performed SQL-based analysis for government welfare audits, validating datasets and supporting audit observations.',
      'Evaluated LLMs and Vision Language Models (VLMs) for multimodal data validation and product-image consistency.'
    ],
    skills: ['KNIME', 'SQL', 'REST APIs', 'AWS S3', 'Data Validation', 'VLMs', 'LLMs', 'Anomaly Detection'],
    link: 'https://cag.gov.in/'
  }
];

const Experience: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('cag-yp');

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-32 sm:py-44 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Spacious Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-24 pb-10 border-b border-[var(--border-hairline)]">
          <div className="lg:col-span-8">
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-[#ff6a2b] mb-4 flex items-center gap-3">
              <span>01 / EXPERIENCE &amp; REMOTE AUDIT</span>
              <span className="h-[1px] w-12 bg-[#ff6a2b]" />
              <span className="text-[var(--text-muted)]">STAGE 01 // VALIDATED LEDGER</span>
            </div>
            <h2
              id="experience-heading"
              className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-[var(--text-primary)] tracking-tight leading-[0.96]"
            >
              Sovereign Audit &amp; <br />
              <span className="italic font-normal text-[#ff6a2b]">Technical Pedagogy</span>.
            </h2>
          </div>

          <p className="lg:col-span-4 font-mono text-xs text-[var(--text-secondary)] leading-relaxed">
            Chaotic telemetry snaps into ordered rows and columns. Duplicates collapse into verified single points of truth across national welfare systems.
          </p>
        </div>

        {/* Open Architectural Ledger Rows (Zero Box Clutter) */}
        <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
          {experiences.map((exp) => {
            const isOpen = activeId === exp.id;

            return (
              <div
                key={exp.id}
                onClick={() => setActiveId(exp.id)}
                className={`group cursor-pointer transition-all duration-500 py-10 sm:py-14 px-4 sm:px-8 rounded-3xl ${
                  isOpen
                    ? 'bg-white/95 dark:bg-[#141310]/90 backdrop-blur-xl shadow-2xl my-4 border border-[#ff6a2b]/30'
                    : 'hover:bg-white/50 dark:hover:bg-[#141310]/50'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Col 1: Giant Chapter Number & Period (3 cols) */}
                  <div className="lg:col-span-3 flex lg:flex-col justify-between items-baseline gap-4">
                    <span className={`font-serif text-5xl sm:text-6xl font-light transition-colors duration-300 ${
                      isOpen ? 'text-[#ff6a2b]' : 'text-[var(--text-muted)] group-hover:text-[var(--text-primary)]'
                    }`}>
                      {exp.number}
                    </span>

                    <div className="space-y-1 font-mono text-xs text-[var(--text-muted)]">
                      <div className="flex items-center gap-1.5 text-[var(--text-primary)] font-medium">
                        <Calendar size={12} className="text-[#ff6a2b]" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin size={12} />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Col 2: Role, Organization & Expandable Dossier (9 cols) */}
                  <div className="lg:col-span-9 space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[var(--text-primary)] group-hover:text-[#ff6a2b] transition-colors">
                            {exp.role}
                          </h3>
                          {exp.isCurrent && (
                            <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-[#2dd4bf]/15 text-[#2dd4bf] border border-[#2dd4bf]/30 font-semibold">
                              ● Active Tenure
                            </span>
                          )}
                        </div>
                        <p className="font-serif text-xl sm:text-2xl text-[var(--text-secondary)] italic mt-1">
                          {exp.organization}
                        </p>
                      </div>

                      {exp.link && (
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="self-start sm:self-center inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[var(--border-hairline)] text-xs font-mono text-[var(--text-secondary)] hover:text-[#ff6a2b] hover:border-[#ff6a2b] transition-colors"
                        >
                          <span>Institution</span>
                          <ArrowUpRight size={13} />
                        </a>
                      )}
                    </div>

                    {/* Summary Line Always Visible */}
                    <p className="text-base sm:text-lg text-[var(--text-primary)] font-light max-w-3xl leading-relaxed">
                      {exp.summary}
                    </p>

                    {/* Detailed Deliverables & Skills */}
                    <div className={`space-y-6 pt-4 border-t border-[var(--border-hairline)] transition-all duration-500 ${
                      isOpen ? 'opacity-100' : 'opacity-80'
                    }`}>
                      <ul className="space-y-3">
                        {exp.bullets.map((bullet, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                            <span className="font-mono text-xs text-[#ff6a2b] mt-1">0{i + 1}</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2 pt-2">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-3.5 py-1.5 rounded-full text-xs font-mono bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] border border-[var(--border-hairline)]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Experience;