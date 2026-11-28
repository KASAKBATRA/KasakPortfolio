import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Github, ExternalLink, ShieldAlert, Layers, X, ChevronLeft, ChevronRight, Eye } from 'lucide-react';

interface Project {
  number: string;
  id: string;
  title: string;
  tagline: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  githubLabel?: string;
  liveUrl?: string;
  linkedinUrl?: string;
  isConfidential?: boolean;
  featureNote?: string;
  image: string;
}

const projects: Project[] = [
  {
    number: '01',
    id: 'mapmywork',
    title: 'MapMyWork',
    tagline: 'Geospatial Workforce Intelligence',
    description: 'Interactive geospatial workforce mapping application that visualizes workforce distribution across multiple cities, with user-driven filtering, cluster bounding, and click-enabled map markers showing workforce statistics and location-specific details.',
    techStack: ['Python', 'GeoPandas', 'Pandas', 'Matplotlib', 'GIS'],
    githubUrl: 'https://github.com/KASAKBATRA/MapMyWork-Workforce-mapping-with-user-input-',
    githubLabel: 'GitHub: MapMyWork',
    featureNote: 'Interactive GIS workforce clusters & geo-telemetry',
    image: '/projects/mapmywork.svg',
  },
  {
    number: '02',
    id: 'campushire',
    title: 'CampusHire Analytics',
    tagline: 'Automated Placement Management & Candidate Verification',
    description: 'SQL-backed placement management system with a responsive UI for automated candidate verification, credential validation, and recruitment telemetry across corporate hiring drives.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'SQL', 'PHP', 'MySQL'],
    githubUrl: 'https://github.com/KASAKBATRA/CampusHire_Analytics',
    githubLabel: 'GitHub: CampusHire',
    featureNote: 'Automated student candidate verification & audit logging',
    image: '/campushire-hero.png',
  },
  {
    number: '03',
    id: 'audit-analytics',
    title: 'Audit Analytics & Data Integration',
    tagline: 'Government Welfare Audit & Automated Pipelines',
    description: 'Work at the Office of the Comptroller & Auditor General of India (CAG). Automated KNIME workflows for data validation, anomaly detection, duplicate identification, and record reconciliation. Built REST APIs moving NREGA and GeM data between databases and AWS S3.',
    techStack: ['KNIME', 'SQL', 'REST APIs', 'AWS S3', 'Data Validation'],
    isConfidential: true,
    featureNote: 'Illustrative workflow · Zero-trust government audit pipeline',
    image: '/projects/audit-analytics.svg',
  },
  {
    number: '04',
    id: 'emotionsmemoria',
    title: 'EmotionsMemoria',
    tagline: 'AI Memory Creator & Emotion Detection',
    description: 'Immersive deployed web application that transforms user photos and memories into emotionally rich digital collections using AI emotion detection, threaded memory wheels, and certificates.',
    techStack: ['JavaScript', 'HTML/CSS', 'AI APIs', 'Netlify'],
    githubUrl: 'https://github.com/KASAKBATRA/EmotionsMemoria',
    githubLabel: 'GitHub: EmotionsMemoria',
    liveUrl: 'https://emotionsmemoria.netlify.app/',
    linkedinUrl: 'https://www.linkedin.com/posts/kasak-batra_emotionsmemoria-webapplaunch-kasakcreates-activity-7347712837563097090-TrWi',
    featureNote: 'Live web app with multi-dimensional sentiment radar',
    image: '/projects/emotionsmemoria.svg',
  }
];

const Projects: React.FC = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : projects.length - 1));
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev !== null && prev < projects.length - 1 ? prev + 1 : 0));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = lightboxIndex !== null ? 'hidden' : '';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-32 sm:py-48 relative perspective-container"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Expansive Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-28 pb-10 border-b border-[var(--border-hairline)]">
          <div className="lg:col-span-8">
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-[#ff6a2b] mb-4 flex items-center gap-3">
              <span>02 / SELECTED SYSTEMS</span>
              <span className="h-[1px] w-12 bg-[#ff6a2b]" />
              <span className="text-[var(--text-muted)]">STAGE 02 // ANOMALY EXTRACTION</span>
            </div>
            <h2
              id="projects-heading"
              className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-[var(--text-primary)] tracking-tight leading-[0.95]"
            >
              Spatial Exhibitions &amp; <br />
              <span className="italic font-normal text-[#ff6a2b]">Applied Engineering</span>.
            </h2>
          </div>

          <p className="lg:col-span-4 font-mono text-xs text-[var(--text-secondary)] leading-relaxed">
            Anomalies glow orange and pull out of the validation lattice as floating 3D panels. Scroll past each architectural system in depth.
          </p>
        </div>

        {/* Asymmetric Floating 3D Gallery (Generous vertical space, alternating sides) */}
        <div className="space-y-32 sm:space-y-44">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <article
                key={project.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center group"
              >
                {/* 3D Tilted Browser Frame Panel */}
                <div
                  className={`lg:col-span-7 relative perspective-container ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  {/* Floating Index Watermark Behind Frame */}
                  <div
                    className={`hidden sm:block absolute -top-16 ${
                      isEven ? '-left-8' : '-right-8'
                    } font-serif text-[9rem] leading-none font-light text-[#ff6a2b]/10 select-none pointer-events-none z-0`}
                  >
                    {project.number}
                  </div>

                  {/* 3D Tilted Mockup Frame */}
                  <div
                    onClick={() => setLightboxIndex(index)}
                    className="relative z-10 rounded-3xl bg-white dark:bg-[#141310] border border-[var(--border-hairline)] group-hover:border-[#ff6a2b]/60 overflow-hidden shadow-[0_30px_70px_-15px_rgba(0,0,0,0.5)] cursor-pointer transition-all duration-700 ease-out"
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: isEven
                        ? 'perspective(1400px) rotateY(7deg) rotateX(2deg)'
                        : 'perspective(1400px) rotateY(-7deg) rotateX(2deg)',
                    }}
                  >
                    {/* Minimal Browser Chrome Bar */}
                    <div className="px-5 py-3.5 bg-[var(--bg-surface)] border-b border-[var(--border-hairline)] flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#ff6a2b]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#2dd4bf]/80" />
                      </div>
                      <span className="font-mono text-[11px] text-[var(--text-muted)] tracking-wider">
                        {project.isConfidential ? 'illustrative-workflow // cag-audit' : `${project.id}.system`}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#ff6a2b] flex items-center gap-1">
                        <Eye size={11} />
                        <span>Inspect</span>
                      </span>
                    </div>

                    {/* Visual Viewport */}
                    <div className="relative aspect-[16/10] bg-[#0e0d0b] overflow-hidden">
                      <img
                        src={project.image}
                        alt={`${project.title} visual preview`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  </div>
                </div>

                {/* Editorial Narrative Panel (85%+ Opaque Backdrop for High Contrast over 3D Canvas) */}
                <div
                  className={`lg:col-span-5 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="p-8 sm:p-10 rounded-3xl bg-white/95 dark:bg-[#141310]/90 backdrop-blur-xl border border-[var(--border-hairline)] shadow-2xl space-y-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#ff6a2b] font-semibold">
                        {project.number} // {project.tagline}
                      </span>
                    </div>

                    <h3 className="font-serif text-3xl sm:text-5xl font-light text-[var(--text-primary)] tracking-tight leading-tight">
                      {project.title}
                    </h3>

                    <p className="text-base text-[var(--text-secondary)] leading-relaxed font-normal">
                      {project.description}
                    </p>

                    {/* Architectural Highlight Pill */}
                    {project.featureNote && (
                      <div className="py-2.5 px-4 rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-hairline)] font-mono text-xs text-[var(--text-primary)] flex items-center gap-2.5">
                        <Layers size={14} className="text-[#ff6a2b] flex-shrink-0" />
                        <span>{project.featureNote}</span>
                      </div>
                    )}

                    {/* Technology Stack */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full text-xs font-mono text-[var(--text-secondary)] border border-[var(--border-hairline)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links & Confidential Status */}
                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--border-hairline)] font-mono text-xs">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ff6a2b] hover:bg-[#ff7e45] text-white font-semibold transition-all shadow-md shadow-[#ff6a2b]/25"
                        >
                          <span>Launch Live App</span>
                          <ExternalLink size={13} />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[#ff6a2b] text-[var(--text-primary)] font-semibold transition-all"
                        >
                          <Github size={14} className="text-[#ff6a2b]" />
                          <span>Source Code</span>
                          <ArrowUpRight size={13} />
                        </a>
                      )}

                      {project.isConfidential && (
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 font-semibold text-[11px]">
                          <ShieldAlert size={13} />
                          <span>Confidential CAG Pipeline · Illustrative Workflow</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Accessible Lightbox Modal */}
        {lightboxIndex !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Project Preview Lightbox"
            className="fixed inset-0 z-[99999] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
            onClick={() => setLightboxIndex(null)}
          >
            <div
              className="relative max-w-5xl w-full bg-white dark:bg-[#141310] border border-[var(--border-hairline)] rounded-3xl overflow-hidden shadow-2xl p-4 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-4 border-b border-[var(--border-hairline)] mb-6">
                <div>
                  <span className="font-mono text-xs text-[#ff6a2b] uppercase font-semibold">
                    {projects[lightboxIndex].number} / {projects[lightboxIndex].tagline}
                  </span>
                  <h4 className="font-serif text-2xl sm:text-3xl text-[var(--text-primary)]">
                    {projects[lightboxIndex].title}
                  </h4>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : projects.length - 1))}
                    className="w-10 h-10 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] flex items-center justify-center text-[var(--text-primary)] hover:text-[#ff6a2b]"
                    aria-label="Previous Project"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((prev) => (prev !== null && prev < projects.length - 1 ? prev + 1 : 0))}
                    className="w-10 h-10 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] flex items-center justify-center text-[var(--text-primary)] hover:text-[#ff6a2b]"
                    aria-label="Next Project"
                  >
                    <ChevronRight size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(null)}
                    className="w-10 h-10 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] flex items-center justify-center text-[var(--text-primary)] hover:text-[#ff6a2b]"
                    aria-label="Close Lightbox"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              <div className="max-h-[70vh] overflow-auto flex items-center justify-center rounded-2xl bg-[#0e0d0b] p-4">
                <img
                  src={projects[lightboxIndex].image}
                  alt={projects[lightboxIndex].title}
                  className="max-h-[65vh] w-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default Projects;