import React from 'react';
import { Briefcase, Sparkles, CheckCircle2 } from 'lucide-react';

interface ExperienceCardItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  badge: string;
  monogram: string;
  accentBg: string;
  highlights: string[];
  stack: string[];
}

const experiences: ExperienceCardItem[] = [
  {
    id: 'cag-yp',
    period: 'Sep 2026 – Present',
    role: 'Young Professional (Data Analytics)',
    organization: 'Office of the Comptroller & Auditor General of India (CAG)',
    location: 'New Delhi, India',
    badge: 'CURRENT ROLE',
    monogram: 'CAG',
    accentBg: 'bg-[#121316] text-white',
    highlights: [
      'Spearheading data analytics and remote audit workflows to support data-driven public sector audit operations.',
      'Applying SQL, Python, and statistical variance screening to isolate high-risk anomalies and generate audit insights.',
    ],
    stack: ['SQL', 'Python', 'Remote Audit', 'Anomaly Detection', 'Analytical Reporting'],
  },
  {
    id: 'dics-faculty',
    period: 'Jul 2026 – Sep 2026',
    role: 'Software Faculty',
    organization: 'Delhi Institute of Computer Science (DICS)',
    location: 'New Delhi, India',
    badge: '150+ STUDENTS MENTORED',
    monogram: 'DICS',
    accentBg: 'bg-[#FF5436] text-white',
    highlights: [
      'Trained 150+ undergraduate learners across Python, Machine Learning, Data Structures & Algorithms (DSA), and DBMS.',
      'Designed hands-on coding labs, SQL query workshops, and end-to-end applied ML capstones.',
    ],
    stack: ['Python', 'Machine Learning', 'DSA', 'DBMS', 'Technical Pedagogy'],
  },
  {
    id: 'cag-intern',
    period: 'Jan 2026 – Jul 2026',
    role: 'Data Analytics Intern',
    organization: 'Office of the Comptroller & Auditor General of India (CAG)',
    location: 'New Delhi, India',
    badge: 'ETL & CLOUD PIPELINES',
    monogram: 'CAG',
    accentBg: 'bg-indigo-600 text-white',
    highlights: [
      'Engineered automated KNIME data validation workflows for duplicate detection and outlier isolation.',
      'Built REST API connectors integrating large-scale NREGA and GeM procurement records with AWS S3 storage.',
    ],
    stack: ['KNIME', 'REST APIs', 'NREGA & GeM', 'AWS S3', 'Data Validation'],
  },
];

const Experience: React.FC = () => {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="py-16 sm:py-24 bg-white/60 border-y border-black/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/[0.08] font-mono text-xs uppercase tracking-wider text-indigo-600 font-semibold mb-3 shadow-sm">
              <Briefcase size={12} />
              <span>02 // EXPERIENCE &amp; IMPACT</span>
            </div>
            <h2
              id="experience-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold text-[#121316] tracking-[-0.03em]"
            >
              Where I&apos;ve{' '}
              <span className="font-serif italic font-normal text-[#FF5436]">
                engineered &amp; taught.
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#71717A] font-mono uppercase tracking-wider">
            PUBLIC SECTOR AUDIT · DATA ENGINEERING · PEDAGOGY
          </p>
        </div>

        {/* Tactile Experience Cards */}
        <div className="space-y-6">
          {experiences.map((exp) => (
            <article
              key={exp.id}
              className="wop-card rounded-3xl p-6 sm:p-8 bg-white border border-black/[0.08]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left Column (4 cols): Monogram, Period & Org */}
                <div className="lg:col-span-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-2xl ${exp.accentBg} font-display font-extrabold text-sm flex items-center justify-center shadow-sm`}
                    >
                      {exp.monogram}
                    </div>
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FAF8F5] border border-black/10 font-mono text-[10px] font-bold text-[#121316]">
                        {exp.badge}
                      </span>
                      <div className="font-mono text-xs text-[#71717A] mt-1">
                        {exp.period}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-extrabold text-[#121316]">
                      {exp.role}
                    </h3>
                    <div className="text-sm font-medium text-[#3F3F46] mt-0.5">
                      {exp.organization}
                    </div>
                  </div>
                </div>

                {/* Right Column (8 cols): Key Contributions & Stack Pills */}
                <div className="lg:col-span-8 space-y-4 lg:pl-6 lg:border-l border-black/[0.07]">
                  <ul className="space-y-2.5">
                    {exp.highlights.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-[15px] text-[#3F3F46] leading-relaxed">
                        <CheckCircle2 size={16} className="text-[#FF5436] flex-shrink-0 mt-1" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {exp.stack.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-full bg-[#FAF8F5] border border-black/[0.07] font-mono text-xs text-[#121316] font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;