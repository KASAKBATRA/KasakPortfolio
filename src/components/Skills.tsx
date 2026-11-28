import React, { useState } from 'react';
import { Terminal, Database, Cpu, Layers, Cloud, Wrench, Sparkles } from 'lucide-react';

interface SkillCategory {
  id: string;
  number: string;
  name: string;
  label: string;
  icon: React.ReactNode;
  accentColor: string;
  skills: { name: string; isCore?: boolean; roleNote: string }[];
  context: string;
}

const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    number: '01',
    name: 'Programming',
    label: 'CORE SYNTAX & RUNTIMES',
    icon: <Terminal size={16} />,
    accentColor: '#ff6a2b',
    context: 'Algorithmic computing, structured database querying, and automation scripting across public audit and ML systems.',
    skills: [
      { name: 'Python', isCore: true, roleNote: 'Primary language for ML, GeoPandas & CAG audit scripts' },
      { name: 'SQL', isCore: true, roleNote: 'Welfare registry reconciliation & multi-table audit joins' },
      { name: 'R', isCore: true, roleNote: 'NPTEL Top 2% · Statistical mining & regression analysis' },
      { name: 'Java', roleNote: 'Object-oriented systems & university pedagogy' },
      { name: 'C', roleNote: 'Memory management & core algorithmic foundations' },
      { name: 'JavaScript', roleNote: 'Interactive browser dashboards & web visualizations' },
      { name: 'HTML', roleNote: 'Semantic accessible document architecture' },
      { name: 'CSS', roleNote: 'Responsive layouts & spatial UI styling' }
    ]
  },
  {
    id: 'data-analytics',
    number: '02',
    name: 'Data Analytics',
    label: 'AUDIT & ETL TELEMETRY',
    icon: <Database size={16} />,
    accentColor: '#2dd4bf',
    context: 'Applied daily at the Office of the Comptroller & Auditor General of India for remote audit, anomaly isolation, and record validation.',
    skills: [
      { name: 'SQL', isCore: true, roleNote: 'Large-scale government dataset validation' },
      { name: 'KNIME', isCore: true, roleNote: 'Automated audit workflows & duplicate record collapsing' },
      { name: 'Power BI', isCore: true, roleNote: 'Executive analytical reporting & variance dashboards' },
      { name: 'Data Cleaning', isCore: true, roleNote: 'Transforming chaotic telemetry into structured tables' },
      { name: 'ETL', roleNote: 'End-to-end extraction & pipeline orchestration' },
      { name: 'Data Validation', isCore: true, roleNote: 'Zero-trust schema & rule verification' },
      { name: 'Data Visualization', roleNote: 'Communicating statistical findings with clarity' }
    ]
  },
  {
    id: 'machine-learning',
    number: '03',
    name: 'Machine Learning',
    label: 'PREDICTIVE & VISION SYSTEMS',
    icon: <Cpu size={16} />,
    accentColor: '#ff6a2b',
    context: 'From foundational statistical learning to published research in computer vision, NLP, and multimodal VLM evaluation.',
    skills: [
      { name: 'Regression', isCore: true, roleNote: 'Continuous trend & fiscal variance modeling' },
      { name: 'Classification', isCore: true, roleNote: 'Risk categorization & supervised decision boundaries' },
      { name: 'Clustering', roleNote: 'Unsupervised anomaly grouping & geospatial segmentation' },
      { name: 'NLP', isCore: true, roleNote: 'Text mining & LLM prompt evaluation' },
      { name: 'Feature Engineering', roleNote: 'Dimensionality reduction & signal extraction' },
      { name: 'OpenCV', isCore: true, roleNote: 'Published NCBISF-24 conference paper on image recognition' }
    ]
  },
  {
    id: 'libraries',
    number: '04',
    name: 'Libraries',
    label: 'SCIENTIFIC COMPUTING STACK',
    icon: <Layers size={16} />,
    accentColor: '#2dd4bf',
    context: 'Vectorized numerical computation, high-throughput dataframe transformation, and predictive modeling.',
    skills: [
      { name: 'NumPy', isCore: true, roleNote: 'High-dimensional matrix & tensor operations' },
      { name: 'Pandas', isCore: true, roleNote: 'In-memory relational data wrangling' },
      { name: 'Scikit-learn', isCore: true, roleNote: 'Classical ML pipelines & cross-validation' },
      { name: 'Matplotlib', roleNote: 'Publication-grade scientific plotting' }
    ]
  },
  {
    id: 'cloud-databases',
    number: '05',
    name: 'Cloud & Databases',
    label: 'INFRASTRUCTURE & STORAGE',
    icon: <Cloud size={16} />,
    accentColor: '#ff6a2b',
    context: 'REST APIs automating data movement between NREGA/GeM government databases and cloud object storage.',
    skills: [
      { name: 'AWS S3', isCore: true, roleNote: 'Automated bucket pipelines for NREGA & GeM audit archives' },
      { name: 'MySQL', isCore: true, roleNote: 'Relational schema design & transactional integrity' },
      { name: 'Neon Database', roleNote: 'Serverless PostgreSQL cloud deployments' }
    ]
  },
  {
    id: 'developer-tools',
    number: '06',
    name: 'Developer Tools',
    label: 'WORKFLOW & AI ACCELERATION',
    icon: <Wrench size={16} />,
    accentColor: '#2dd4bf',
    context: 'Modern version control, AI-assisted engineering environments, and rapid prototyping workflows.',
    skills: [
      { name: 'Git', isCore: true, roleNote: 'Distributed version control & branch hygiene' },
      { name: 'GitHub', roleNote: 'Open-source repositories & CI deployments' },
      { name: 'VS Code', roleNote: 'Primary polyglot development environment' },
      { name: 'Cursor', isCore: true, roleNote: 'AI-native codebase architecture & refactoring' },
      { name: 'GitHub Copilot', roleNote: 'Accelerated boilerplate & test synthesis' },
      { name: 'Claude', isCore: true, roleNote: 'Deep analytical reasoning & documentation' }
    ]
  }
];

const Skills: React.FC = () => {
  const [activeCategoryId, setActiveCategoryId] = useState<string>('data-analytics');
  const [hoveredSkill, setHoveredSkill] = useState<{ name: string; roleNote: string } | null>(null);

  const activeCategory = skillCategories.find((c) => c.id === activeCategoryId) || skillCategories[0];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-32 sm:py-48 border-t border-[var(--border-hairline)] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Spacious Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-20 pb-10 border-b border-[var(--border-hairline)]">
          <div className="lg:col-span-8">
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-[#ff6a2b] mb-4 flex items-center gap-3">
              <span>04 / TECHNICAL CONSTELLATION</span>
              <span className="h-[1px] w-12 bg-[#ff6a2b]" />
              <span className="text-[var(--text-muted)]">STAGE 03 // ORBITING NODES</span>
            </div>
            <h2
              id="skills-heading"
              className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-[var(--text-primary)] tracking-tight leading-[0.95]"
            >
              Interactive Skill <br />
              <span className="italic font-normal text-[#ff6a2b]">Constellation</span>.
            </h2>
          </div>

          <p className="lg:col-span-4 font-mono text-xs text-[var(--text-secondary)] leading-relaxed">
            The lattice reorganizes into a luminous constellation. Select a domain orbit below or hover any node to inspect its real-world application.
          </p>
        </div>

        {/* Category Orbit Selector Pills */}
        <div className="flex flex-wrap items-center gap-3 mb-16" role="tablist" aria-label="Skill Categories">
          {skillCategories.map((cat) => {
            const isActive = cat.id === activeCategoryId;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategoryId(cat.id);
                  setHoveredSkill(null);
                }}
                className={`inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-mono text-xs uppercase tracking-widest transition-all duration-300 ${
                  isActive
                    ? 'bg-[#ff6a2b] text-white font-semibold shadow-lg shadow-[#ff6a2b]/30 scale-105'
                    : 'bg-white/85 dark:bg-[#141310]/85 text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-hairline)] hover:border-[#ff6a2b]/50'
                }`}
              >
                <span>{cat.number}</span>
                <span>/</span>
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Constellation Stage + Full Architectural Index */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Interactive Radial Orbital Visualizer (7 cols) */}
          <div className="lg:col-span-7 relative flex items-center justify-center min-h-[440px] sm:min-h-[520px] rounded-3xl bg-white/90 dark:bg-[#141310]/85 backdrop-blur-xl border border-[var(--border-hairline)] p-6 sm:p-12 shadow-2xl overflow-hidden">
            
            {/* Concentric Orbit Rings SVG */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none opacity-30"
              viewBox="0 0 500 500"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="250" cy="250" r="95" stroke="currentColor" strokeDasharray="4 6" className="text-[#ff6a2b]" />
              <circle cx="250" cy="250" r="165" stroke="currentColor" strokeDasharray="2 8" className="text-[#2dd4bf]" />
              <circle cx="250" cy="250" r="220" stroke="currentColor" strokeOpacity="0.3" className="text-[var(--text-muted)]" />
              <line x1="250" y1="20" x2="250" y2="480" stroke="currentColor" strokeOpacity="0.12" />
              <line x1="20" y1="250" x2="480" y2="250" stroke="currentColor" strokeOpacity="0.12" />
            </svg>

            {/* Central Core Nucleus */}
            <div className="relative z-10 w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[var(--bg-canvas)] border-2 border-[#ff6a2b] shadow-[0_0_50px_rgba(255,106,43,0.25)] flex flex-col items-center justify-center text-center p-4">
              <div className="text-[#ff6a2b] mb-1">{activeCategory.icon}</div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                ORBIT {activeCategory.number}
              </div>
              <div className="font-serif text-xl sm:text-2xl text-[var(--text-primary)] leading-tight mt-0.5">
                {activeCategory.name}
              </div>
            </div>

            {/* Orbiting Skill Nodes positioned in a circle */}
            {activeCategory.skills.map((skill, index) => {
              const total = activeCategory.skills.length;
              const angle = (index / total) * 2 * Math.PI - Math.PI / 2;
              const radiusPercent = index % 2 === 0 ? 36 : 42;
              const left = 50 + Math.cos(angle) * radiusPercent;
              const top = 50 + Math.sin(angle) * radiusPercent;
              const isSelected = hoveredSkill?.name === skill.name;

              return (
                <button
                  key={skill.name}
                  type="button"
                  onMouseEnter={() => setHoveredSkill(skill)}
                  onFocus={() => setHoveredSkill(skill)}
                  onClick={() => setHoveredSkill(skill)}
                  style={{
                    left: `${left}%`,
                    top: `${top}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  className={`absolute z-20 px-4 py-2 rounded-full font-mono text-xs transition-all duration-300 whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#ff6a2b] text-white font-semibold scale-110 shadow-xl shadow-[#ff6a2b]/40'
                      : skill.isCore
                      ? 'bg-[var(--bg-canvas)] text-[var(--text-primary)] border-2 border-[#2dd4bf]/70 hover:border-[#ff6a2b] shadow-md'
                      : 'bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] border border-[var(--border-hairline)] hover:text-[var(--text-primary)] hover:border-[#ff6a2b]'
                  }`}
                >
                  {skill.isCore && (
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#2dd4bf] mr-2" />
                  )}
                  <span>{skill.name}</span>
                </button>
              );
            })}
          </div>

          {/* Right: Editorial Inspection Telemetry & Complete Skill Matrix (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 sm:p-10 rounded-3xl bg-white/95 dark:bg-[#141310]/90 backdrop-blur-xl border border-[var(--border-hairline)] shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
                <span className="font-mono text-xs uppercase tracking-widest text-[#ff6a2b] font-semibold">
                  {activeCategory.number} // {activeCategory.label}
                </span>
                <span className="font-mono text-xs text-[#2dd4bf]">
                  {activeCategory.skills.length} NODES
                </span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl font-light text-[var(--text-primary)]">
                {hoveredSkill ? hoveredSkill.name : activeCategory.name}
              </h3>

              <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                {hoveredSkill ? hoveredSkill.roleNote : activeCategory.context}
              </p>

              <div className="pt-4 border-t border-[var(--border-hairline)] flex items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                <Sparkles size={13} className="text-[#ff6a2b]" />
                <span>
                  {hoveredSkill
                    ? 'Click another orbiting node to inspect capability'
                    : 'Hover or tap any orbiting node on the constellation'}
                </span>
              </div>
            </div>

            {/* Compact Full-Spectrum Index so all skills remain accessible for SEO & quick scanning */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white/80 dark:bg-[#141310]/75 backdrop-blur-md border border-[var(--border-hairline)] space-y-4">
              <div className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
                COMPLETE CAPABILITY LEDGER
              </div>
              <div className="space-y-2.5 text-xs font-mono">
                {skillCategories.map((cat) => (
                  <div
                    key={cat.id}
                    onClick={() => setActiveCategoryId(cat.id)}
                    className="flex flex-wrap items-baseline gap-2 cursor-pointer group py-1"
                  >
                    <span className="text-[#ff6a2b] font-semibold min-w-[130px] group-hover:underline">
                      {cat.name}:
                    </span>
                    <span className="text-[var(--text-secondary)] flex-1">
                      {cat.skills.map((s) => s.name).join(' · ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Skills;