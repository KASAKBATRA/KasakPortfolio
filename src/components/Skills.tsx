import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface SkillCluster {
  id: string;
  code: string;
  title: string;
  color: string;
  hub: { x: number; y: number };
  skills: { name: string; detail: string; angle: number; radius: number }[];
}

const CONSTELLATION_CLUSTERS: SkillCluster[] = [
  {
    id: 'languages',
    code: '01',
    title: 'Languages & Querying',
    color: '#8B5CF6',
    hub: { x: 25, y: 30 },
    skills: [
      { name: 'Python', detail: 'Machine Learning, Pandas, Automation & GeoPandas', angle: -135, radius: 13 },
      { name: 'SQL', detail: 'Complex queries, joins, window functions & audit analysis', angle: -70, radius: 14 },
      { name: 'R', detail: 'Statistical modeling & data mining', angle: -15, radius: 13 },
      { name: 'Java', detail: 'Object-oriented software systems', angle: 40, radius: 14 },
      { name: 'C', detail: 'Data structures & foundational systems', angle: 110, radius: 13 },
      { name: 'JavaScript', detail: 'Modern web interactivity & API integration', angle: 165, radius: 14 },
      { name: 'HTML / CSS', detail: 'Semantic markup & responsive modern styling', angle: 215, radius: 14 },
    ],
  },
  {
    id: 'analytics',
    code: '02',
    title: 'Audit Analytics & BI',
    color: '#7DD3FC',
    hub: { x: 74, y: 27 },
    skills: [
      { name: 'KNIME Workflows', detail: 'Automated anomaly detection, duplicate checks & workflows', angle: -145, radius: 14 },
      { name: 'Power BI', detail: 'Executive reporting & KPI dashboards', angle: -75, radius: 13 },
      { name: 'Data Validation', detail: 'Cross-table reconciliation & schema verification', angle: -5, radius: 15 },
      { name: 'ETL Pipelines', detail: 'Extract, Transform, Load pipelines', angle: 65, radius: 14 },
      { name: 'Z-Score Anomaly Detection', detail: 'Statistical variance screening (>2.5σ outliers)', angle: 140, radius: 15 },
    ],
  },
  {
    id: 'ml',
    code: '03',
    title: 'Machine Learning & GIS',
    color: '#C4B5FD',
    hub: { x: 28, y: 74 },
    skills: [
      { name: 'Machine Learning', detail: 'Regression, Classification, Clustering & Feature Engineering', angle: -150, radius: 14 },
      { name: 'Scikit-learn', detail: 'ML pipelines & model evaluation', angle: -90, radius: 13 },
      { name: 'GeoPandas', detail: 'Geospatial workforce mapping & CRS projections', angle: -30, radius: 15 },
      { name: 'OpenCV', detail: 'Computer vision & edge detection', angle: 25, radius: 14 },
      { name: 'Pandas', detail: 'Tabular data transformation & analysis', angle: 90, radius: 13 },
      { name: 'NumPy', detail: 'Vectorized numerical operations', angle: 145, radius: 14 },
      { name: 'Matplotlib', detail: 'Statistical charting & visualization', angle: 195, radius: 15 },
    ],
  },
  {
    id: 'cloud',
    code: '04',
    title: 'Cloud & Data Systems',
    color: '#22D3EE',
    hub: { x: 74, y: 73 },
    skills: [
      { name: 'AWS S3', detail: 'Cloud object storage & automated audit data lake', angle: -140, radius: 14 },
      { name: 'MySQL', detail: 'Relational schema design & transactional storage', angle: -65, radius: 14 },
      { name: 'REST APIs (NREGA & GeM)', detail: 'Government database connectors & integration', angle: 10, radius: 15 },
      { name: 'Neon Database', detail: 'Serverless PostgreSQL storage', angle: 85, radius: 13 },
      { name: 'Git & GitHub', detail: 'Distributed version control & collaboration', angle: 160, radius: 14 },
    ],
  },
];

const Skills: React.FC = () => {
  const [activeClusterId, setActiveClusterId] = useState<string>('languages');
  const [hoveredSkill, setHoveredSkill] = useState<{ name: string; detail: string; cluster: string } | null>(null);

  const activeCluster =
    CONSTELLATION_CLUSTERS.find((c) => c.id === activeClusterId) || CONSTELLATION_CLUSTERS[0];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative py-28 sm:py-36 px-5 sm:px-10"
    >
      <div className="mx-auto max-w-7xl relative z-10">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 mb-14"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#C4B5FD]">
            04 // Interactive Tech Constellation — Skills
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6C728B]">
            4 Orbital Clusters · 24 Core Technologies
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <h2
              id="skills-heading"
              className="font-display font-bold tracking-[-0.03em] text-white leading-[1.03]"
              style={{ fontSize: 'clamp(2.2rem, 4.6vw, 3.8rem)' }}
            >
              Connected Stack
              <br />
              <span className="text-[#7DD3FC]">Constellation.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-[#A1A7BD] leading-[1.7] font-light">
            Select any orbital cluster to illuminate its connected technologies across languages, CAG audit analytics, machine learning, geospatial intelligence, and cloud infrastructure.
          </p>
        </div>

        {/* Category Filter Pills (Mobile + Desktop Quick Switching) */}
        <div className="flex flex-wrap gap-2.5 mb-8">
          {CONSTELLATION_CLUSTERS.map((cluster) => {
            const isSelected = cluster.id === activeClusterId;
            return (
              <button
                key={cluster.id}
                type="button"
                onClick={() => {
                  setActiveClusterId(cluster.id);
                  setHoveredSkill(null);
                }}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-all duration-300 ${
                  isSelected
                    ? 'bg-white text-[#080910] font-semibold shadow-[0_0_24px_rgba(139,92,246,0.45)]'
                    : 'border border-white/12 bg-white/[0.03] text-[#A1A7BD] hover:border-white/30 hover:text-white'
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: cluster.color }}
                />
                <span>{cluster.title}</span>
              </button>
            );
          })}
        </div>

        {/* Main Interactive Constellation Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Desktop Interactive Orbital SVG Map (7 Cols) */}
          <div className="hidden md:block lg:col-span-7 glass-panel rounded-3xl p-4 sm:p-6 relative overflow-hidden min-h-[500px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background: `radial-gradient(480px circle at ${activeCluster.hub.x}% ${activeCluster.hub.y}%, ${activeCluster.color}22, transparent 70%)`,
                transition: 'background 0.6s ease',
              }}
            />

            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-[470px] relative z-10 select-none"
              role="img"
              aria-label="Interactive technology constellation visualization"
            >
              {/* Subtle inter-cluster constellation backbone lines */}
              <g stroke="rgba(255,255,255,0.08)" strokeWidth="0.22" strokeDasharray="1 1.2">
                <line x1="25" y1="30" x2="74" y2="27" />
                <line x1="25" y1="30" x2="28" y2="74" />
                <line x1="74" y1="27" x2="74" y2="73" />
                <line x1="28" y1="74" x2="74" y2="73" />
                <line x1="25" y1="30" x2="74" y2="73" />
              </g>

              {/* Render all 4 orbital clusters */}
              {CONSTELLATION_CLUSTERS.map((cluster) => {
                const isActive = cluster.id === activeClusterId;

                return (
                  <g key={cluster.id}>
                    {/* Orbital ring around cluster hub */}
                    <circle
                      cx={cluster.hub.x}
                      cy={cluster.hub.y}
                      r={isActive ? 16 : 12.5}
                      fill="none"
                      stroke={cluster.color}
                      strokeWidth={isActive ? 0.35 : 0.16}
                      strokeOpacity={isActive ? 0.5 : 0.16}
                      strokeDasharray={isActive ? 'none' : '1.2 1.2'}
                    />

                    {/* Satellite nodes & spokes */}
                    {cluster.skills.map((skill) => {
                      const rad = (skill.angle * Math.PI) / 180;
                      const r = isActive ? skill.radius : skill.radius * 0.82;
                      const sx = cluster.hub.x + Math.cos(rad) * r;
                      const sy = cluster.hub.y + Math.sin(rad) * r;
                      const isSkillHovered = hoveredSkill?.name === skill.name;

                      return (
                        <g
                          key={skill.name}
                          className="cursor-pointer"
                          onClick={() => {
                            setActiveClusterId(cluster.id);
                            setHoveredSkill({
                              name: skill.name,
                              detail: skill.detail,
                              cluster: cluster.title,
                            });
                          }}
                          onMouseEnter={() => {
                            setActiveClusterId(cluster.id);
                            setHoveredSkill({
                              name: skill.name,
                              detail: skill.detail,
                              cluster: cluster.title,
                            });
                          }}
                        >
                          <line
                            x1={cluster.hub.x}
                            y1={cluster.hub.y}
                            x2={sx}
                            y2={sy}
                            stroke={cluster.color}
                            strokeWidth={isSkillHovered ? 0.45 : isActive ? 0.25 : 0.12}
                            strokeOpacity={isSkillHovered ? 0.95 : isActive ? 0.48 : 0.16}
                          />

                          <circle
                            cx={sx}
                            cy={sy}
                            r={isSkillHovered ? 1.85 : isActive ? 1.25 : 0.75}
                            fill={isSkillHovered ? '#FFFFFF' : cluster.color}
                            fillOpacity={isActive ? 1 : 0.45}
                          />

                          {isActive && (
                            <text
                              x={sx}
                              y={sy - 2.2}
                              textAnchor="middle"
                              fill={isSkillHovered ? '#FFFFFF' : '#D7DBE8'}
                              fontSize="2.25"
                              fontFamily="IBM Plex Mono, monospace"
                              fontWeight={isSkillHovered ? '600' : '400'}
                            >
                              {skill.name}
                            </text>
                          )}
                        </g>
                      );
                    })}

                    {/* Central Hub Node */}
                    <g
                      className="cursor-pointer"
                      onClick={() => {
                        setActiveClusterId(cluster.id);
                        setHoveredSkill(null);
                      }}
                    >
                      <circle
                        cx={cluster.hub.x}
                        cy={cluster.hub.y}
                        r={isActive ? 3.5 : 2.3}
                        fill="#080910"
                        stroke={cluster.color}
                        strokeWidth={isActive ? 0.7 : 0.4}
                      />
                      <circle
                        cx={cluster.hub.x}
                        cy={cluster.hub.y}
                        r={isActive ? 1.3 : 0.8}
                        fill={cluster.color}
                      />
                      <text
                        x={cluster.hub.x}
                        y={cluster.hub.y + (isActive ? 6.2 : 4.8)}
                        textAnchor="middle"
                        fill={isActive ? '#FFFFFF' : '#A1A7BD'}
                        fontSize={isActive ? '2.55' : '2.05'}
                        fontFamily="Syne, sans-serif"
                        fontWeight="700"
                      >
                        {cluster.code} · {cluster.title.split(' ')[0]}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>

            {/* Bottom Telemetry Bar inside Constellation */}
            <div className="relative z-10 border-t border-white/10 pt-4 flex items-center justify-between gap-4 font-mono text-[11px]">
              <span className="text-[#C4B5FD]">
                {hoveredSkill
                  ? `${hoveredSkill.name} — ${hoveredSkill.detail}`
                  : `Active Cluster: ${activeCluster.title} (${activeCluster.skills.length} nodes)`}
              </span>
              <span className="text-[#6C728B] shrink-0">Hover or click nodes</span>
            </div>
          </div>

          {/* Right Readable Category Inspector & Full Skills Index (5 Cols on desktop, primary view on mobile) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            {/* Active Cluster Detailed Focus Card */}
            <div className="glass-panel rounded-3xl p-6 sm:p-8 flex-1 space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.22em]"
                    style={{ color: activeCluster.color }}
                  >
                    Cluster {activeCluster.code}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white mt-1">
                    {activeCluster.title}
                  </h3>
                </div>
                <span
                  className="h-3 w-3 rounded-full shadow-[0_0_16px_currentColor]"
                  style={{ backgroundColor: activeCluster.color, color: activeCluster.color }}
                />
              </div>

              <div className="space-y-3">
                {activeCluster.skills.map((skill) => {
                  const isHighlighted = hoveredSkill?.name === skill.name;
                  return (
                    <div
                      key={skill.name}
                      onMouseEnter={() =>
                        setHoveredSkill({
                          name: skill.name,
                          detail: skill.detail,
                          cluster: activeCluster.title,
                        })
                      }
                      className={`group rounded-xl border p-3.5 transition-all duration-300 ${
                        isHighlighted
                          ? 'border-[#8B5CF6]/60 bg-[#8B5CF6]/10'
                          : 'border-white/8 bg-white/[0.02] hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-white">
                          {skill.name}
                        </span>
                        <span
                          className="h-1.5 w-1.5 rounded-full opacity-60 group-hover:opacity-100 transition-opacity"
                          style={{ backgroundColor: activeCluster.color }}
                        />
                      </div>
                      <p className="text-xs text-[#A1A7BD] mt-1 leading-relaxed">
                        {skill.detail}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;