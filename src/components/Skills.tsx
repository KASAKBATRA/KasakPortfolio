import React from 'react';

interface SkillGroup {
  number: string;
  category: string;
  items: { name: string; note: string }[];
}

const skillGroups: SkillGroup[] = [
  {
    number: '01',
    category: 'Languages',
    items: [
      { name: 'Python', note: 'Data Pipelines & ML' },
      { name: 'SQL', note: 'Audit Queries & Joins' },
      { name: 'R', note: 'Statistical Modeling' },
      { name: 'Java', note: 'Object-Oriented Systems' },
    ],
  },
  {
    number: '02',
    category: 'Analytics & BI',
    items: [
      { name: 'KNIME', note: 'Automated Audit Workflows' },
      { name: 'Power BI', note: 'Executive Dashboards' },
      { name: 'Data Validation', note: 'Duplicate & Anomaly Rules' },
      { name: 'ETL Pipelines', note: 'Public-Sector Reconciliation' },
    ],
  },
  {
    number: '03',
    category: 'ML & AI',
    items: [
      { name: 'Machine Learning', note: 'Regression & Classification' },
      { name: 'OpenCV', note: 'Computer Vision & Edge Detection' },
      { name: 'GeoPandas', note: 'Spatial Workforce Clustering' },
      { name: 'Scikit-learn & Pandas', note: 'Feature Engineering' },
    ],
  },
  {
    number: '04',
    category: 'Data & Cloud',
    items: [
      { name: 'AWS S3', note: 'Cloud Object Storage' },
      { name: 'MySQL', note: 'Relational Schema Design' },
      { name: 'REST APIs', note: 'NREGA & GeM Integrations' },
      { name: 'Git & Linux', note: 'Reproducible Research' },
    ],
  },
];

const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-20 sm:py-28 border-b border-[var(--border-hairline)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="pb-10 border-b border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#E4472B] font-semibold mb-2">
              04 — SKILLS
            </div>
            <h2
              id="skills-heading"
              className="font-serif text-4xl sm:text-5xl font-normal text-[var(--text-primary)] tracking-[-0.025em]"
            >
              Technical Index.
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted-readable)]">
            LANGUAGES · ANALYTICS &amp; BI · ML &amp; AI · DATA &amp; CLOUD
          </p>
        </div>

        {/* 4-Column Grid of Pill-Free Labels Separated by Thin Rules */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-l border-[var(--border-hairline)]">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="border-r border-b border-[var(--border-hairline)] p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A8577] pb-3 border-b border-[var(--border-hairline)]">
                  <span>GROUP {group.number}</span>
                  <span className="w-2 h-2 bg-[#E8B33B]" aria-hidden="true" />
                </div>

                <h3 className="font-serif text-2xl text-[var(--text-primary)] mt-4 mb-5">
                  {group.category}
                </h3>

                {/* Pill-Free Vertical Ledger Separated by Thin Rules */}
                <ul className="divide-y divide-[var(--border-hairline)]">
                  {group.items.map((item) => (
                    <li key={item.name} className="py-3 flex flex-col">
                      <span className="font-mono text-sm font-semibold text-[var(--text-primary)] tracking-tight">
                        {item.name}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--text-muted-readable)] mt-0.5">
                        {item.note}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;