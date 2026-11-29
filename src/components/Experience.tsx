import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { PersonaType } from '../pages/HomePage';

interface ExperienceProps {
  inspectMode?: boolean;
  activePersona?: PersonaType;
}

interface ExperienceNode {
  id: string;
  nodeCode: string;
  period: string;
  role: string;
  organization: string;
  badge: string;
  color: string;
  bullets: string[];
  stack: string[];
}

const CAREER_NODES: ExperienceNode[] = [
  {
    id: 'cag-yp',
    nodeCode: 'Node_01 // Current_Role',
    period: 'Sep 2026 – Present',
    role: 'Young Professional (Data Analytics)',
    organization: 'Office of the Comptroller & Auditor General of India (CAG)',
    badge: 'ACTIVE · NEW DELHI',
    color: 'border-[#14AE5C] text-[#14AE5C]',
    bullets: [
      'Spearheading data analytics and remote audit workflows to support data-driven public sector audit operations.',
      'Applying SQL, Python, and statistical variance screening to isolate risk indicators and generate audit insights.',
    ],
    stack: ['SQL', 'Python', 'Remote Audit', 'Anomaly Detection', 'Analytical Reporting'],
  },
  {
    id: 'dics-faculty',
    nodeCode: 'Node_02 // Teaching_&_Mentorship',
    period: 'Jul 2026 – Sep 2026',
    role: 'Software Faculty',
    organization: 'Delhi Institute of Computer Science (DICS)',
    badge: '150+ STUDENTS TRAINED',
    color: 'border-[#0D99FF] text-[#0D99FF]',
    bullets: [
      'Trained 150+ engineering students across Python, Machine Learning, Data Structures & Algorithms (DSA), and DBMS.',
      'Mentored student capstone projects and practical SQL/ML problem-solving labs.',
    ],
    stack: ['Python', 'Machine Learning', 'DSA', 'DBMS', 'Technical Pedagogy'],
  },
  {
    id: 'cag-intern',
    nodeCode: 'Node_03 // Foundation_Pipeline',
    period: 'Jan 2026 – Jul 2026',
    role: 'Data Analytics Intern',
    organization: 'Office of the Comptroller & Auditor General of India (CAG)',
    badge: 'KNIME & AWS S3',
    color: 'border-[#9747FF] text-[#9747FF]',
    bullets: [
      'Engineered automated KNIME data validation workflows for duplicate detection and anomaly isolation.',
      'Built REST API connectors moving large-scale NREGA and GeM procurement records to AWS S3.',
    ],
    stack: ['KNIME', 'REST APIs', 'NREGA & GeM', 'AWS S3', 'ETL Validation'],
  },
];

const Experience: React.FC<ExperienceProps> = ({ inspectMode = true }) => {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="relative">
      {/* Frame Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 font-mono text-xs">
        <div className="flex items-center gap-2 text-[#14AE5C] font-bold">
          <span>Frame 03 // Career_Progression_Timeline</span>
          <span className="px-2 py-0.5 rounded bg-[#14AE5C]/10 text-[#14AE5C] text-[10px]">
             Prototype Flow · 03 Nodes
          </span>
        </div>
        <span className="text-[#75757A] text-[11px]"> Intern ➔ Faculty ➔ Young Professional @ CAG</span>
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
            id="experience-heading"
            className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E1E1E] tracking-tight"
          >
            Experience &amp; Career Progression
          </h2>
          <p className="text-sm text-[#4A4A4F] mt-1">
            From engineering KNIME &amp; AWS S3 audit pipelines as an intern to training 150+ students and serving as a Young Professional at CAG of India.
          </p>
        </div>

        {/* Connected Figma Prototype Nodes */}
        <div className="space-y-6">
          {CAREER_NODES.map((node, index) => (
            <div key={node.id} className="relative">
              <article className="p-6 bg-[#F5F5F7] border border-[#E5E5EA] hover:border-[#0D99FF] transition-colors">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#E5E5EA] font-mono text-xs">
                  <span className="font-bold text-[#1E1E1E]">{node.nodeCode}</span>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 bg-white border font-bold text-[10px] ${node.color}`}>
                      {node.badge}
                    </span>
                    <span className="text-[#75757A] font-semibold">{node.period}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-4">
                    <h3 className="font-display text-2xl font-extrabold text-[#1E1E1E]">
                      {node.role}
                    </h3>
                    <div className="text-sm font-medium text-[#4A4A4F] mt-1">
                      {node.organization}
                    </div>
                  </div>

                  <div className="lg:col-span-8 space-y-3">
                    <ul className="space-y-2">
                      {node.bullets.map((b, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#1E1E1E] leading-relaxed"
                        >
                          <CheckCircle2 size={16} className="text-[#0D99FF] flex-shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {node.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 bg-white border border-[#E5E5EA] font-mono text-[11px] text-[#1E1E1E] font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>

              {/* Figma Prototype Connector Noodle between roles */}
              {index < CAREER_NODES.length - 1 && (
                <div className="flex items-center justify-center py-1 text-[#0D99FF] font-mono text-[10px]">
                  <span className="px-2 py-0.5 bg-[#0D99FF]/10 border border-[#0D99FF]/30 rounded-full inline-flex items-center gap-1">
                    <span>Prototype Flow</span>
                    <ArrowRight size={11} className="rotate-90" />
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;