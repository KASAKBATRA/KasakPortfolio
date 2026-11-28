import React from 'react';
import { ArrowRight } from 'lucide-react';

interface LedgerProject {
  number: string;
  title: string;
  scope: string;
  tags: string;
  href?: string;
}

const projectsList: LedgerProject[] = [
  {
    number: '01',
    title: 'MapMyWork',
    scope: 'Geospatial workforce mapping, Python, GeoPandas.',
    tags: 'PYTHON / GEOPANDAS / SPATIAL TELEMETRY',
    href: 'https://github.com/KASAKBATRA/MapMyWork-Workforce-mapping-with-user-input-',
  },
  {
    number: '02',
    title: 'CampusHire Analytics',
    scope: 'SQL placement system with automated candidate verification.',
    tags: 'SQL / AUTOMATED VERIFICATION / RELATIONAL AUDIT',
    href: 'https://github.com/KASAKBATRA/CampusHire_Analytics',
  },
  {
    number: '03',
    title: 'Audit Analytics & Data Integration',
    scope: 'Automated validation workflows, government database integrations.',
    tags: 'KNIME / REST APIS / NREGA & GEM / AWS S3',
  },
];

const Projects: React.FC = () => {
  return (
    <section
      id="projects"
      aria-labelledby="aud-02-heading"
      className="py-16 sm:py-24 border-b-2 border-[#111827]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Section Reference Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 mb-6 border-b-2 border-[#111827]">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#7A1F2B] font-bold">
              REF // AUD-02
            </div>
            <h2
              id="aud-02-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-[-0.03em] uppercase mt-1"
            >
              AUD-02 Projects
            </h2>
          </div>
          <a
            href="https://github.com/KASAKBATRA"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs uppercase tracking-[0.12em] text-[#7A1F2B] font-bold hover:bg-[#F2E205] hover:text-[#111827] px-2 py-1 transition-colors"
          >
            GITHUB REPOSITORY INDEX ↗
          </a>
        </div>

        {/* Numbered Index List (01, 02, 03) with Sliding Left Oxblood Line on Hover */}
        <div className="divide-y divide-[#111827] border-b-2 border-[#111827]">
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
                className="group relative block py-8 sm:py-10 pl-4 sm:pl-6 pr-2 overflow-hidden transition-colors hover:bg-[#ECE7DC]/60"
              >
                {/* Thin Oxblood Line that Slides in from the Left on Hover */}
                <span
                  className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#7A1F2B] -translate-x-full group-hover:translate-x-0 transition-transform duration-200 ease-out"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-baseline">
                  {/* Number (01, 02, 03) */}
                  <div className="md:col-span-2 font-mono text-sm uppercase tracking-[0.14em] text-[#7A1F2B] font-bold">
                    INDEX // {project.number}
                  </div>

                  {/* Project Title & Description */}
                  <div className="md:col-span-8 space-y-2">
                    <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-[#111827] group-hover:text-[#7A1F2B] transition-colors tracking-[-0.025em]">
                      {project.title}
                    </h3>
                    <p className="font-sans text-[17px] leading-[1.6] text-[#1F2937] max-w-[65ch]">
                      {project.scope}
                    </p>
                    <div className="font-mono text-xs uppercase tracking-[0.12em] text-[#374151] pt-1">
                      {project.tags}
                    </div>
                  </div>

                  {/* Moving Arrow on Hover */}
                  <div className="md:col-span-2 flex md:justify-end items-center">
                    <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#111827] group-hover:text-[#7A1F2B] font-bold">
                      <span>{project.href ? 'INSPECT' : 'WORKING PAPER'}</span>
                      <ArrowRight
                        size={18}
                        className="text-[#7A1F2B] transition-transform duration-200 group-hover:translate-x-2"
                      />
                    </span>
                  </div>
                </div>
              </Wrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;