import React from 'react';

interface SkillsProps {
  inspectMode?: boolean;
}

const TOKEN_GROUPS = [
  {
    token: 'sys.tokens.languages',
    title: 'Languages & Querying',
    color: 'border-l-4 border-l-[#0D99FF]',
    items: ['Python', 'SQL', 'R', 'Java', 'C', 'JavaScript', 'HTML / CSS'],
  },
  {
    token: 'sys.tokens.analytics',
    title: 'Audit Analytics & BI',
    color: 'border-l-4 border-l-[#14AE5C]',
    items: ['KNIME Workflows', 'Power BI', 'Automated Data Validation', 'ETL Pipelines', 'Z-Score Anomaly Detection'],
  },
  {
    token: 'sys.tokens.ml_spatial',
    title: 'Machine Learning & GIS',
    color: 'border-l-4 border-l-[#9747FF]',
    items: ['Machine Learning', 'OpenCV', 'GeoPandas', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib'],
  },
  {
    token: 'sys.tokens.cloud_data',
    title: 'Cloud & Data Systems',
    color: 'border-l-4 border-l-[#F24822]',
    items: ['AWS S3', 'MySQL', 'REST APIs (NREGA & GeM)', 'Git & GitHub', 'Relational Schema'],
  },
];

const Skills: React.FC<SkillsProps> = ({ inspectMode = true }) => {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="relative">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 font-mono text-xs">
        <span className="text-[#0D99FF] font-bold">
          Frame 05 // Technical_System_Tokens (DLS)
        </span>
        <span className="text-[#75757A] text-[11px]">4 Token Collections</span>
      </div>

      <div
        className={`relative bg-white p-6 sm:p-10 shadow-sm ${
          inspectMode ? 'figma-selection-box' : 'border border-[#E5E5EA]'
        }`}
      >
        {inspectMode && (
          <>
            <span className="figma-handle -top-1.5 -left-1.5" aria-hidden="true" />
            <span className="figma-handle -top-1.5 -right-1.5" aria-hidden="true" />
            <span className="figma-handle -bottom-1.5 -left-1.5" aria-hidden="true" />
            <span className="figma-handle -bottom-1.5 -right-1.5" aria-hidden="true" />
          </>
        )}

        <div className="mb-8">
          <h2
            id="skills-heading"
            className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E1E1E] tracking-tight"
          >
            Technical Stack &amp; Data Tokens
          </h2>
          <p className="text-sm text-[#4A4A4F] mt-1">
            Core languages, analytics engines, and machine learning frameworks used across CAG audit pipelines and research.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {TOKEN_GROUPS.map((group) => (
            <div
              key={group.token}
              className={`p-5 bg-[#F5F5F7] border border-[#E5E5EA] ${group.color} space-y-3`}
            >
              <div className="font-mono text-[11px] text-[#75757A]">{group.token}</div>
              <h3 className="font-display text-xl font-extrabold text-[#1E1E1E]">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 bg-white border border-[#E5E5EA] font-mono text-xs text-[#1E1E1E] font-medium"
                  >
                    {item}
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