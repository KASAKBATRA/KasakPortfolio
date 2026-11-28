import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  href?: string;
  linkLabel?: string;
  featured?: boolean;
}

const projects: ProjectItem[] = [
  {
    id: 'mapmywork',
    number: '01',
    title: 'MapMyWork',
    subtitle: 'Geospatial Workforce Mapping & Regional Telemetry',
    description:
      'Geospatial workforce mapping system built with Python and GeoPandas to visualize regional labor distribution, spatial clustering, and user-filtered civic boundaries.',
    tags: ['PYTHON', 'GEOPANDAS', 'GEOSPATIAL WORKFORCE MAPPING'],
    href: 'https://github.com/KASAKBATRA/MapMyWork-Workforce-mapping-with-user-input-',
    linkLabel: 'Inspect Repository',
    featured: true,
  },
  {
    id: 'campushire',
    number: '02',
    title: 'CampusHire Analytics',
    subtitle: 'SQL Placement System & Candidate Verification',
    description:
      'SQL placement system with automated candidate verification, relational eligibility checks, and audit-ready recruitment reporting.',
    tags: ['SQL', 'AUTOMATED VERIFICATION', 'PLACEMENT ANALYTICS'],
    href: 'https://github.com/KASAKBATRA/CampusHire_Analytics',
    linkLabel: 'Inspect Repository',
  },
  {
    id: 'audit-analytics',
    number: '03',
    title: 'Audit Analytics & Data Integration',
    subtitle: 'Automated Validation Workflows & Government Database Integrations',
    description:
      'Automated validation workflows, duplicate isolation rules, and government database integrations moving NREGA and GeM records via REST APIs and AWS S3.',
    tags: ['KNIME WORKFLOWS', 'REST APIS', 'AWS S3', 'DATA VALIDATION'],
  },
];

const Projects: React.FC = () => {
  const featuredProject = projects[0];
  const secondaryProjects = projects.slice(1);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-20 sm:py-28 border-b border-[var(--border-hairline)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[var(--border-hairline)]">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#E4472B] font-semibold mb-2">
              02 — PROJECTS
            </div>
            <h2
              id="projects-heading"
              className="font-serif text-4xl sm:text-5xl font-normal text-[var(--text-primary)] tracking-[-0.025em]"
            >
              Selected Technical Works.
            </h2>
          </div>
          <a
            href="https://github.com/KASAKBATRA"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-primary)] hover:text-[#E4472B] transition-colors"
          >
            <span>GitHub Archive</span>
            <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1.5" />
          </a>
        </div>

        {/* 1. Featured First Project (Larger Editorial Showcase) */}
        <article className="py-12 sm:py-16 border-b border-[var(--border-hairline)] group">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-baseline">
            <div className="lg:col-span-3 space-y-2">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-primary)]">
                <span className="px-2 py-0.5 bg-[#E8B33B] text-[#141414] font-semibold">
                  FEATURED / {featuredProject.number}
                </span>
              </div>
              <div className="font-mono text-xs text-[var(--text-muted-readable)] uppercase tracking-[0.1em] pt-1">
                {featuredProject.subtitle}
              </div>
            </div>

            <div className="lg:col-span-9 space-y-5">
              <div className="flex items-baseline justify-between gap-4">
                <h3
                  className="font-serif font-normal text-[var(--text-primary)] group-hover:text-[#E4472B] transition-colors tracking-[-0.03em] leading-none"
                  style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.25rem)' }}
                >
                  {featuredProject.href ? (
                    <a
                      href={featuredProject.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-baseline gap-4"
                    >
                      <span>{featuredProject.title}</span>
                      <ArrowRight
                        size={30}
                        className="text-[#E4472B] transition-transform duration-300 group-hover:translate-x-2.5 flex-shrink-0"
                      />
                    </a>
                  ) : (
                    featuredProject.title
                  )}
                </h3>
              </div>

              <p className="text-[18px] leading-[1.65] text-[var(--text-secondary)] max-w-[66ch]">
                {featuredProject.description}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-muted-readable)]">
                {featuredProject.tags.map((tag, idx) => (
                  <React.Fragment key={tag}>
                    <span>{tag}</span>
                    {idx < featuredProject.tags.length - 1 && (
                      <span className="text-[#E4472B]" aria-hidden="true">
                        /
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </article>

        {/* 2. Subsequent Projects in Clean Editorial List Rows */}
        <div className="divide-y divide-[var(--border-hairline)]">
          {secondaryProjects.map((project) => {
            const RowTag = project.href ? 'a' : 'div';
            const rowProps = project.href
              ? {
                  href: project.href,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                }
              : {};

            return (
              <RowTag
                key={project.id}
                {...rowProps}
                className="block py-10 sm:py-12 group transition-colors"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline">
                  {/* Index Number */}
                  <div className="lg:col-span-3 font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted-readable)]">
                    <span className="text-[#E4472B] font-semibold mr-2">{project.number}</span>
                    <span>— {project.subtitle.split('&')[0].trim()}</span>
                  </div>

                  {/* Title, One-Line Description & Monospace Tags */}
                  <div className="lg:col-span-7 space-y-3">
                    <h3 className="font-serif text-3xl sm:text-4xl font-normal text-[var(--text-primary)] group-hover:text-[#E4472B] transition-colors tracking-[-0.02em]">
                      {project.title}
                    </h3>
                    <p className="text-[17.5px] leading-[1.6] text-[var(--text-secondary)] max-w-[65ch]">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-muted-readable)]">
                      {project.tags.map((tag, idx) => (
                        <React.Fragment key={tag}>
                          <span>{tag}</span>
                          {idx < project.tags.length - 1 && (
                            <span className="text-[#E8B33B]" aria-hidden="true">
                              ·
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Sliding Arrow Column */}
                  <div className="lg:col-span-2 flex lg:justify-end items-center">
                    <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-primary)] group-hover:text-[#E4472B] transition-colors">
                      <span>{project.href ? 'View' : 'Dossier'}</span>
                      <ArrowRight
                        size={18}
                        className="text-[#E4472B] transition-transform duration-300 group-hover:translate-x-2"
                      />
                    </span>
                  </div>
                </div>
              </RowTag>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;