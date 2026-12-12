import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ChevronDown, MapPin } from 'lucide-react';

interface CareerMilestone {
  id: string;
  index: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  badge: string;
  summary: string;
  bullets: string[];
  stack: string[];
}

const CAREER_MILESTONES: CareerMilestone[] = [
  {
    id: 'cag-yp',
    index: '01',
    period: 'Sep 2026 – Present',
    role: 'Young Professional (Data Analytics)',
    organization: 'Office of the Comptroller & Auditor General of India (CAG)',
    location: 'New Delhi, India',
    badge: 'Current Role',
    summary:
      'Supporting data-driven remote audit activities and analytical reporting for national oversight programs.',
    bullets: [
      'Spearheading data analytics and remote audit workflows to support data-driven public sector audit operations.',
      'Applying SQL, Python, and statistical variance screening to isolate risk indicators and generate audit insights.',
    ],
    stack: ['SQL', 'Python', 'Remote Audit', 'Anomaly Detection', 'Analytical Reporting'],
  },
  {
    id: 'dics-faculty',
    index: '02',
    period: 'Jul 2026 – Sep 2026',
    role: 'Software Faculty',
    organization: 'Delhi Institute of Computer Science (DICS)',
    location: 'New Delhi, India',
    badge: '150+ Students Trained',
    summary:
      'Trained students in software engineering, programming paradigms, and foundational data science.',
    bullets: [
      'Trained 150+ engineering students across Python, C, C++, Java, SQL, Data Analytics, Machine Learning, Data Structures & Algorithms (DSA), IoT, Operating Systems, and DBMS.',
      'Mentored student capstone projects and practical SQL/ML problem-solving labs.',
    ],
    stack: ['Python', 'Machine Learning', 'DSA', 'DBMS', 'Java & C/C++', 'Technical Pedagogy'],
  },
  {
    id: 'cag-intern',
    index: '03',
    period: 'Jan 2026 – Jul 2026',
    role: 'Data Analytics Intern',
    organization: 'Office of the Comptroller & Auditor General of India (CAG)',
    location: 'New Delhi, India',
    badge: 'KNIME & AWS S3',
    summary:
      'Engineered automated audit pipelines, REST API data bridges, and multimodal model evaluations.',
    bullets: [
      'Developed KNIME workflows for audit analytics: data validation, anomaly detection, duplicate identification, and record reconciliation.',
      'Built REST APIs for NREGA and GeM data integration, automating data transfer between databases and AWS S3.',
      'Performed SQL-based analysis for government welfare audits, validating datasets and supporting audit observations.',
      'Evaluated LLMs and Vision Language Models (VLMs) for multimodal data validation and product-image consistency.',
    ],
    stack: ['KNIME', 'REST APIs', 'NREGA & GeM', 'AWS S3', 'SQL Audits', 'LLMs & VLMs'],
  },
];

const Experience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [expandedId, setExpandedId] = useState<string>('cag-yp');

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
  });

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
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
            02 // Spatial Journey — Experience
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6C728B]">
            Intern → Faculty → Young Professional @ CAG
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <h2
              id="experience-heading"
              className="font-display font-bold tracking-[-0.03em] text-white leading-[1.04]"
              style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)' }}
            >
              Experience &amp;
              <br />
              <span className="text-[#7DD3FC]">Career Trajectory.</span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-5 text-sm sm:text-base text-[#A1A7BD] leading-[1.75] font-light lg:pt-3"
          >
            From engineering KNIME &amp; AWS S3 audit pipelines as an intern to mentoring 150+ students in computer science and serving as a Young Professional at the Office of the Comptroller &amp; Auditor General of India.
          </motion.p>
        </div>

        {/* Interactive Glowing Vertical Timeline */}
        <div ref={containerRef} className="relative pl-8 sm:pl-14">
          {/* Static ambient rail */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] sm:left-[23px] top-3 bottom-3 w-[1px] bg-white/10"
          />
          {/* Scroll-driven animated glowing beam */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute left-[11px] sm:left-[23px] top-3 bottom-3 w-[2px] -ml-[0.5px] origin-top bg-gradient-to-b from-[#8B5CF6] via-[#C4B5FD] to-[#7DD3FC] shadow-[0_0_16px_rgba(139,92,246,0.9)]"
          />

          <div className="space-y-8">
            {CAREER_MILESTONES.map((node, idx) => {
              const isOpen = expandedId === node.id;
              return (
                <motion.article
                  key={node.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: idx * 0.08 }}
                  className="relative"
                >
                  {/* Floating Luminous Timeline Node */}
                  <button
                    type="button"
                    aria-label={`Toggle details for ${node.role}`}
                    onClick={() => setExpandedId(isOpen ? '' : node.id)}
                    className={`absolute -left-[29px] sm:-left-[41px] top-7 h-5 w-5 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? 'bg-[#8B5CF6] ring-4 ring-[#8B5CF6]/25 shadow-[0_0_20px_rgba(139,92,246,0.95)]'
                        : 'bg-[#121526] border border-white/30 hover:border-[#7DD3FC]'
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  </button>

                  {/* Interactive Expandable Milestone Card */}
                  <div
                    className={`glass-panel glass-panel-hover rounded-2xl transition-all duration-400 overflow-hidden ${
                      isOpen ? 'border-[#8B5CF6]/45' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? '' : node.id)}
                      aria-expanded={isOpen}
                      className="w-full text-left p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 focus:outline-none"
                    >
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
                          <span className="text-[#7DD3FC]">{node.period}</span>
                          <span className="text-white/20">/</span>
                          <span className="rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-2.5 py-0.5 text-[10px] text-[#C4B5FD]">
                            {node.badge}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#6C728B]">
                            <MapPin className="w-3 h-3" />
                            {node.location}
                          </span>
                        </div>

                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                          {node.role}
                        </h3>

                        <p className="text-sm sm:text-base text-[#A1A7BD]">
                          {node.organization}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 self-start md:self-center shrink-0">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6C728B]">
                          {isOpen ? 'Collapse' : 'Inspect'}
                        </span>
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-white transition-transform duration-300 ${
                            isOpen ? 'rotate-180 border-[#8B5CF6]/60 text-[#C4B5FD]' : ''
                          }`}
                        >
                          <ChevronDown className="w-4 h-4" />
                        </span>
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 sm:px-8 pb-8 pt-2 border-t border-white/8 space-y-6">
                            <p className="text-sm sm:text-[15px] text-[#C4B5FD]/90 leading-relaxed">
                              {node.summary}
                            </p>

                            <ul className="space-y-3">
                              {node.bullets.map((bullet, bIdx) => (
                                <li
                                  key={bIdx}
                                  className="flex items-start gap-3 text-sm sm:text-[15px] text-[#D7DBE8] leading-relaxed font-light"
                                >
                                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#7DD3FC] shrink-0" />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="flex flex-wrap gap-2 pt-2">
                              {node.stack.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-[#A1A7BD]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;