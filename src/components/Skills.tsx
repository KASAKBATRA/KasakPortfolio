import React from 'react';
import { Cpu, Code2, BarChart3, Cloud } from 'lucide-react';

interface SkillBentoGroup {
  code: string;
  category: string;
  subtitle: string;
  accent: string;
  chips: string[];
}

const skillGroups: SkillBentoGroup[] = [
  {
    code: '01',
    category: 'Languages & Core',
    subtitle: 'Production scripting & query languages',
    accent: 'bg-[#FF5436] text-white',
    chips: ['Python', 'SQL', 'R', 'Java', 'C', 'JavaScript', 'HTML / CSS'],
  },
  {
    code: '02',
    category: 'Analytics & Audit BI',
    subtitle: 'Public-sector data validation & dashboards',
    accent: 'bg-[#121316] text-white',
    chips: ['KNIME Analytics', 'Power BI', 'Automated Audit Validation', 'ETL Pipelines', 'Z-Score Anomaly Screening'],
  },
  {
    code: '03',
    category: 'Machine Learning & Spatial',
    subtitle: 'Predictive modeling, vision & GIS',
    accent: 'bg-indigo-600 text-white',
    chips: ['Machine Learning', 'OpenCV', 'GeoPandas', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib'],
  },
  {
    code: '04',
    category: 'Data & Cloud Infrastructure',
    subtitle: 'Storage, APIs & relational systems',
    accent: 'bg-emerald-600 text-white',
    chips: ['AWS S3', 'MySQL', 'REST APIs (NREGA & GeM)', 'Git & GitHub', 'Relational Schema Design'],
  },
];

const Skills: React.FC = () => {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-16 sm:py-24 bg-white/60 border-y border-black/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/[0.08] font-mono text-xs uppercase tracking-wider text-indigo-600 font-semibold mb-3 shadow-sm">
              <Cpu size={12} />
              <span>04 // TECHNICAL TOOLKIT</span>
            </div>
            <h2
              id="skills-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold text-[#121316] tracking-[-0.03em]"
            >
              Craft &amp;{' '}
              <span className="font-serif italic font-normal text-[#FF5436]">
                technical stack.
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#71717A] font-mono uppercase tracking-wider">
            LANGUAGES · ANALYTICS · ML &amp; GIS · CLOUD
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.code}
              className="wop-card rounded-3xl p-6 sm:p-8 bg-white flex flex-col justify-between space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-[#121316]">
                    {group.category}
                  </h3>
                  <p className="text-sm text-[#71717A] mt-0.5">{group.subtitle}</p>
                </div>
                <span className={`px-3 py-1 rounded-full font-mono text-xs font-bold ${group.accent}`}>
                  {group.code}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.chips.map((chip) => (
                  <span
                    key={chip}
                    className="px-3.5 py-1.5 rounded-full bg-[#FAF8F5] hover:bg-[#121316] hover:text-white border border-black/[0.08] font-mono text-xs text-[#121316] font-medium transition-colors"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;