import React from 'react';
import { ArrowRight, Code2, Cpu, ExternalLink, Layers } from 'lucide-react';

interface LedgerProject {
  number: string;
  title: string;
  scope: string;
  architecture: string;
  tags: string[];
  href?: string;
}

const projectsList: LedgerProject[] = [
  {
    number: '01',
    title: 'MapMyWork',
    scope:
      'Interactive geospatial workforce mapping platform visualizing regional labor distribution, spatial clustering, and city-level density telemetry.',
    architecture: 'GeoPandas Spatial Engine -> Matplotlib GIS Layer -> Dynamic User Filter Pipeline',
    tags: ['PYTHON', 'GEOPANDAS', 'SPATIAL TELEMETRY', 'GIS MAPPING'],
    href: 'https://github.com/KASAKBATRA/MapMyWork-Workforce-mapping-with-user-input-',
  },
  {
    number: '02',
    title: 'CampusHire Analytics',
    scope:
      'Automated candidate verification and placement telemetry system with relational SQL audit trails and real-time eligibility screening.',
    architecture: 'Relational SQL Schema -> Automated Credential Validator -> Recruiter Dashboard',
    tags: ['SQL', 'AUTOMATED VERIFICATION', 'RELATIONAL AUDIT', 'ANALYTICS'],
    href: 'https://github.com/KASAKBATRA/CampusHire_Analytics',
  },
  {
    number: '03',
    title: 'Audit Analytics & Data Integration',
    scope:
      'High-volume automated validation workflows, duplicate isolation, and government database integrations for NREGA and GeM datasets.',
    architecture: 'REST API Ingestion -> KNIME Z-Score Validation -> AWS S3 Data Lake',
    tags: ['KNIME', 'REST APIS', 'NREGA & GEM', 'AWS S3'],
  },
];

const Projects: React.FC = () => {
  return (
    <section id="projects" aria-labelledby="aud-02-heading" className="p-6 sm:p-10">
      {/* Section Reference Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 mb-8 border-b border-slate-200">
        <div>
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-indigo-600 font-bold flex items-center gap-2">
            <Code2 size={14} className="text-cyan-600" />
            <span>REF // AUD-02 · SYSTEM ARCHITECTURE</span>
          </div>
          <h2
            id="aud-02-heading"
            className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-[-0.03em] mt-1"
          >
            AUD-02 Projects
          </h2>
        </div>
        <a
          href="https://github.com/KASAKBATRA"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-indigo-600 font-bold hover:bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-200 transition-colors"
        >
          <span>GITHUB REPOSITORY INDEX</span>
          <ExternalLink size={13} />
        </a>
      </div>

      {/* Numbered 3D Tilt Project Cards (01, 02, 03) with Sliding Neon Left Bar */}
      <div className="space-y-5">
        {projectsList.map((project) => {
          const Wrapper = project.href ? 'a' : 'div';
          const wrapperProps = project.href
            ? {
                href: project.href,
                target: '_blank',
                rel: 'noopener noreferrer',
              }
            : {};

          return (
            <Wrapper
              key={project.number}
              {...wrapperProps}
              className="tech-card-3d group relative block rounded-2xl border border-indigo-200/90 bg-gradient-to-br from-white via-white to-indigo-50/40 p-6 sm:p-8 overflow-hidden"
            >
              {/* Sliding Left Indigo/Cyan Laser Line on Hover */}
              <span
                className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-indigo-600 via-cyan-500 to-indigo-600 -translate-x-full group-hover:translate-x-0 transition-transform duration-200 ease-out"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                {/* Number Badge */}
                <div className="md:col-span-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-900 text-cyan-300 font-mono text-xs uppercase tracking-[0.14em] font-bold">
                    <Layers size={12} />
                    SYS-{project.number}
                  </span>
                </div>

                {/* Project Title, Scope, and Pipeline Architecture */}
                <div className="md:col-span-8 space-y-3">
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors tracking-[-0.02em]">
                    {project.title}
                  </h3>
                  <p className="font-sans text-[16px] leading-[1.6] text-slate-600 max-w-[65ch]">
                    {project.scope}
                  </p>

                  {/* Pipeline Architecture Strip */}
                  <div className="px-3.5 py-2 rounded-lg bg-slate-900 text-slate-200 font-mono text-xs flex items-center gap-2 overflow-x-auto">
                    <Cpu size={13} className="text-cyan-400 flex-shrink-0" />
                    <span className="text-cyan-300 font-semibold">PIPELINE:</span>
                    <span className="whitespace-nowrap">{project.architecture}</span>
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-indigo-50 border border-indigo-200/80 font-mono text-[11px] uppercase tracking-[0.1em] text-indigo-700 font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Moving Arrow on Hover */}
                <div className="md:col-span-2 flex md:justify-end items-center self-center">
                  <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-indigo-50 group-hover:bg-indigo-600 font-mono text-xs uppercase tracking-[0.12em] text-indigo-700 group-hover:text-white font-bold transition-colors">
                    <span>{project.href ? 'INSPECT' : 'PIPELINE'}</span>
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-1.5"
                    />
                  </span>
                </div>
              </div>
            </Wrapper>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;