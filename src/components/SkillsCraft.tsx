import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SkillItem {
  name: string;
  context: string;
  proof: string;
}

interface SkillGroup {
  id: string;
  category: string;
  index: string;
  summary: string;
  skills: SkillItem[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    category: 'Languages & Web',
    index: '01',
    summary: 'Core programming languages and modern web interfaces for interactive portals.',
    skills: [
      { name: 'Python', context: 'C&AG of India · MapMyWork · Teaching', proof: 'Automated application-name standardisation, data pipelines, geospatial logic, and ML scripting.' },
      { name: 'SQL', context: 'C&AG (CDMA) · CampusHire · Teaching', proof: 'Relational schema design, eligibility verification queries, and large-scale audit reconciliation.' },
      { name: 'R', context: 'NPTEL Top 2% Elite · IIT Roorkee', proof: 'Business analytics, statistical hypothesis testing, and data mining models.' },
      { name: 'React', context: 'C&AG (RDAC) · EmotionsMemoria', proof: 'Built an internal office mapping portal and deployed interactive solo AI web apps.' },
      { name: 'JavaScript', context: 'EmotionsMemoria · CampusHire', proof: 'Client-side state, interactive data views, and responsive frontend engineering.' },
      { name: 'Java', context: 'Software Faculty · DICS', proof: 'Taught object-oriented design, data structures, and applied lab programming.' },
      { name: 'C / C++', context: 'Software Faculty · DICS', proof: 'Delivered core foundations in algorithms, memory concepts, and DSA labs.' },
      { name: 'HTML / CSS', context: 'Web Engineering · NSS Design', proof: 'Accessible semantic layouts and crisp responsive design systems.' },
    ],
  },
  {
    id: 'analytics',
    category: 'Analytics & BI',
    index: '02',
    summary: 'Data cleaning, reconciliation, ETL pipelines, and executive-ready dashboards.',
    skills: [
      { name: 'KNIME', context: 'Office of the C&AG of India (CDMA)', proof: 'Engineered automated workflows for validation, anomaly detection, duplicates, and reconciliation.' },
      { name: 'Power BI', context: 'Data Analytics & Visualisation', proof: 'Executive dashboards translating raw records into clear operational KPIs.' },
      { name: 'Excel', context: 'C&AG (RDAC Railway Wing)', proof: 'Designed dashboard prototypes, data collection toolkits, and standardised master sheets.' },
      { name: 'ETL Pipelines', context: 'Audit & Data Engineering', proof: 'End-to-end extraction, cleaning, schema normalisation, and dataset compilation.' },
      { name: 'Data Validation', context: 'C&AG Audit Workflows', proof: 'Systematic duplicate detection, mismatch flagging, and cross-table verification.' },
    ],
  },
  {
    id: 'ml',
    category: 'AI & Machine Learning',
    index: '03',
    summary: 'Statistical modelling, geospatial analysis, computer vision, and model evaluation.',
    skills: [
      { name: 'Scikit-learn', context: 'ML Models · Hello AI Book', proof: 'Regression, classification, clustering pipelines, and intuitive model diagnostics.' },
      { name: 'Pandas & NumPy', context: 'Analytics & ML Pipelines', proof: 'Vectorised transformations, feature engineering, and high-speed tabular analysis.' },
      { name: 'GeoPandas', context: 'MapMyWork Project', proof: 'Spatial joins, coordinate clustering, and interactive city-level workforce mapping.' },
      { name: 'OpenCV', context: 'NCBISF-24 Conference Paper', proof: 'Image-to-pencil recognition pipeline combining computer vision with ML.' },
      { name: 'LLM / VLM Eval', context: 'Office of the C&AG of India (CDMA)', proof: 'Evaluated large language models and vision-language models on structured document tasks.' },
      { name: 'Matplotlib', context: 'EDA & Research Papers', proof: 'Analytical charts, diagnostic curves, and publication-ready visualisations.' },
    ],
  },
  {
    id: 'cloud',
    category: 'Databases & Cloud',
    index: '04',
    summary: 'Structured relational backends, automated ingestion, and cloud object storage.',
    skills: [
      { name: 'AWS S3', context: 'Office of the C&AG of India (CDMA)', proof: 'Built REST APIs moving structured analytical payloads cleanly into S3 buckets.' },
      { name: 'REST APIs', context: 'C&AG (CDMA) · Full-Stack Apps', proof: 'Automated ingestion endpoints connecting data tools with cloud storage.' },
      { name: 'MySQL', context: 'CampusHire · Teaching Labs', proof: 'Normalised tables, joins, constraints, and multi-entity placement analytics.' },
      { name: 'Neon', context: 'Cloud Postgres Projects', proof: 'Serverless PostgreSQL provisioning for modern web and analytics builds.' },
    ],
  },
  {
    id: 'workflow',
    category: 'Developer Workflow',
    index: '05',
    summary: 'Version control, rapid prototyping, and AI-assisted software craftsmanship.',
    skills: [
      { name: 'Git & GitHub', context: 'Open Source & Production Repos', proof: 'Branching workflows, versioned releases, and collaborative code reviews.' },
      { name: 'VS Code', context: 'Daily Engineering Environment', proof: 'Python, TypeScript, and SQL development with integrated debugging.' },
      { name: 'Cursor', context: 'Rapid Prototyping', proof: 'Accelerating full-stack scaffolding and iterative refactoring.' },
      { name: 'GitHub Copilot', context: 'AI-Assisted Development', proof: 'Pair-programming boilerplate, tests, and data-cleaning utilities.' },
      { name: 'Claude', context: 'Research & Technical Writing', proof: 'Brainstorming architectures, reviewing edge cases, and sharpening technical docs.' },
    ],
  },
];

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages' },
  { id: 'analytics', label: 'Analytics & BI' },
  { id: 'ml', label: 'AI & ML' },
  { id: 'cloud', label: 'Cloud & DB' },
  { id: 'workflow', label: 'Workflow' },
];

const SkillsCraft: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(SKILL_GROUPS[0].skills[0]);

  const visibleGroups =
    activeFilter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === activeFilter);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const rows = sectionRef.current?.querySelectorAll('[data-skill-row]');
      if (rows && rows.length) {
        gsap.from(rows, {
          y: 14,
          opacity: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="bg-[#F0F1EF] text-[#16181A] py-20 sm:py-28"
    >
      <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
        {/* Crisp Engineering Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D2D8D1]">
          <div>
            <p className="font-mono text-[12px] font-medium tracking-[0.14em] uppercase text-[#56615C]">
              Technical Capabilities
            </p>
            <h2 className="mt-2 font-display font-extrabold text-[44px] sm:text-[60px] lg:text-[72px] leading-[0.98] tracking-[-0.04em] text-[#16181A]">
              Technical stack
            </h2>
          </div>

          <div className="lg:max-w-[460px] space-y-5">
            <p className="text-[15px] leading-[1.68] text-[#45494C] text-justify [hyphens:auto]">
              Click any tool below to inspect how I apply it across production audit pipelines,
              machine learning models, and web builds.
            </p>

            {/* Monospace underline discipline filters */}
            <div
              role="tablist"
              aria-label="Filter skills by discipline"
              className="flex flex-wrap items-center gap-x-5 gap-y-2"
            >
              {FILTERS.map((filter) => {
                const isSelected = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`relative pb-1.5 font-mono text-[12.5px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'text-[#14261F] font-semibold'
                        : 'text-[#6C7370] hover:text-[#16181A]'
                    }`}
                  >
                    <span>{filter.label}</span>
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[#14261F]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live Interactive Stack Inspector Strip */}
        <div className="mt-8 rounded-[16px] bg-[#14261F] text-[#F0F1EF] px-6 py-5 border border-[#254035] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 shrink-0">
            <span className="font-mono text-[14px] font-semibold text-[#5BD69C]">
              {selectedSkill.name}
            </span>
            <span className="font-mono text-[12px] text-[#9BB2A7]">{selectedSkill.context}</span>
          </div>
          <p className="text-[14px] leading-[1.6] text-[#DCE4DF] md:text-right max-w-[620px]">
            {selectedSkill.proof}
          </p>
        </div>

        {/* Architectural Horizontal Ledger */}
        <div className="mt-4 divide-y divide-[#D2D8D1]">
          {visibleGroups.map((group) => (
            <div
              key={group.id}
              data-skill-row
              className="py-8 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              {/* Left Column: Monospace Index + Discipline Title + Summary */}
              <div className="lg:col-span-5 flex items-start gap-4">
                <span className="font-mono text-[14px] font-semibold text-[#6C7772] tabular-nums shrink-0 pt-1.5">
                  {group.index}
                </span>
                <div>
                  <h3 className="font-display font-extrabold text-[22px] sm:text-[24px] leading-[1.15] tracking-[-0.025em] text-[#16181A]">
                    {group.category}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.64] text-[#4E5552] text-justify [hyphens:auto]">
                    {group.summary}
                  </p>
                </div>
              </div>

              {/* Right Column: Interactive Skill Buttons */}
              <div className="lg:col-span-7 flex flex-wrap gap-2.5 lg:pt-0.5">
                {group.skills.map((skill) => {
                  const isSelected = selectedSkill.name === skill.name;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() => setSelectedSkill(skill)}
                      aria-pressed={isSelected}
                      className={`inline-flex items-center rounded-[10px] border px-4 py-2.5 font-mono text-[13px] font-medium transition-colors duration-200 min-h-[40px] ${
                        isSelected
                          ? 'bg-[#14261F] text-[#5BD69C] border-[#14261F]'
                          : 'bg-white text-[#14261F] border-[#D6DCD5] hover:border-[#14261F] hover:bg-[#FAFBF9]'
                      }`}
                    >
                      {skill.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsCraft;
