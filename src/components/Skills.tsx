import React from 'react';
import { Cpu } from 'lucide-react';

interface SkillLedgerRow {
  code: string;
  category: string;
  tools: string;
  chips: string[];
  level: number;
}

const skillRows: SkillLedgerRow[] = [
  {
    code: 'CAT-01',
    category: 'Languages',
    tools: 'Python, SQL, R, Java',
    chips: ['Python', 'SQL', 'R', 'Java', 'C', 'JavaScript'],
    level: 96,
  },
  {
    code: 'CAT-02',
    category: 'Analytics & BI',
    tools: 'KNIME, Power BI, Automated Audit Validation, ETL Pipelines',
    chips: ['KNIME', 'Power BI', 'Audit Validation', 'ETL Pipelines', 'Z-Score Screening'],
    level: 95,
  },
  {
    code: 'CAT-03',
    category: 'ML & AI',
    tools: 'Machine Learning, OpenCV, GeoPandas, Scikit-learn, Pandas',
    chips: ['Machine Learning', 'OpenCV', 'GeoPandas', 'Scikit-learn', 'Pandas', 'NumPy'],
    level: 92,
  },
  {
    code: 'CAT-04',
    category: 'Data & Cloud',
    tools: 'AWS S3, MySQL, REST APIs (NREGA & GeM Integrations)',
    chips: ['AWS S3', 'MySQL', 'REST APIs', 'NREGA & GeM Pipelines', 'Git'],
    level: 90,
  },
];

const Skills: React.FC = () => {
  return (
    <section id="skills" aria-labelledby="aud-04-heading" className="p-6 sm:p-10">
      {/* Section Reference Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 mb-8 border-b border-slate-200">
        <div>
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-indigo-600 font-bold flex items-center gap-2">
            <Cpu size={14} className="text-cyan-600" />
            <span>REF // AUD-04 · NEURAL &amp; DATA MATRIX</span>
          </div>
          <h2
            id="aud-04-heading"
            className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-[-0.03em] mt-1"
          >
            AUD-04 Skills
          </h2>
        </div>
        <div className="font-mono text-xs uppercase tracking-[0.12em] text-slate-500">
          TECHNICAL CAPABILITY TELEMETRY
        </div>
      </div>

      {/* 3D Tilt Skill Matrix Cards + Ruled Table Hybrid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {skillRows.map((row) => (
          <div
            key={row.code}
            className="tech-card-3d rounded-2xl border border-indigo-200/90 bg-white p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded bg-slate-900 text-cyan-300 font-mono text-xs uppercase tracking-[0.12em] font-bold">
                {row.code}
              </span>
              <span className="font-mono text-xs font-bold text-indigo-600">
                TELEMETRY // {row.level}%
              </span>
            </div>

            <div className="flex items-baseline justify-between">
              <h3 className="font-display text-2xl font-extrabold text-slate-900">
                {row.category}
              </h3>
            </div>

            {/* Holographic Progress Bar */}
            <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500"
                style={{ width: `${row.level}%` }}
              />
            </div>

            <p className="font-mono text-xs text-slate-600">{row.tools}</p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {row.chips.map((chip) => (
                <span
                  key={chip}
                  className="px-2.5 py-1 rounded-md bg-indigo-50/80 border border-indigo-200/70 font-mono text-xs text-indigo-800 font-semibold"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;