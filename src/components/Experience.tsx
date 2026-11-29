import React from 'react';
import { Briefcase, CheckCircle2, Database, Terminal } from 'lucide-react';

interface LedgerExperienceRow {
  id: string;
  period: string;
  role: string;
  organization: string;
  scope: string;
  stack: string[];
  status: string;
}

const experienceRows: LedgerExperienceRow[] = [
  {
    id: 'AUD-01-A',
    period: 'Sep 2026 – Present',
    role: 'Young Professional',
    organization: 'Office of the Comptroller & Auditor General of India (CAG)',
    scope:
      'Leading data analytics, remote audit pipelines, anomaly detection, and SQL/Python telemetry analysis across sovereign public datasets.',
    stack: ['SQL', 'Python', 'Remote Audit', 'Anomaly Detection', 'Risk Analytics'],
    status: 'ACTIVE NODE',
  },
  {
    id: 'AUD-01-B',
    period: 'Jul – Sep 2026',
    role: 'Software Faculty',
    organization: 'Delhi Institute of Computer Science (DICS)',
    scope:
      'Trained 150+ engineering students in Python, Machine Learning, Data Structures & Algorithms (DSA), and DBMS with hands-on lab projects.',
    stack: ['Python', 'Machine Learning', 'DSA', 'DBMS', 'Mentorship'],
    status: 'VERIFIED',
  },
  {
    id: 'AUD-01-C',
    period: 'Jan – Jul 2026',
    role: 'Data Analytics Intern',
    organization: 'Office of the Comptroller & Auditor General of India (CAG)',
    scope:
      'Engineered automated KNIME audit workflows, REST APIs for NREGA and GeM procurement records, and scalable AWS S3 storage integrations.',
    stack: ['KNIME', 'REST APIs', 'NREGA & GeM', 'AWS S3', 'ETL Pipelines'],
    status: 'VERIFIED',
  },
];

const Experience: React.FC = () => {
  return (
    <section id="experience" aria-labelledby="aud-01-heading" className="p-6 sm:p-10">
      {/* Section Reference Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 mb-8 border-b border-slate-200">
        <div>
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-indigo-600 font-bold flex items-center gap-2">
            <Database size={13} className="text-cyan-600" />
            <span>REF // AUD-01 · CAREER TELEMETRY</span>
          </div>
          <h2
            id="aud-01-heading"
            className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-[-0.03em] mt-1"
          >
            AUD-01 Experience
          </h2>
        </div>
        <div className="font-mono text-xs uppercase tracking-[0.12em] text-slate-500">
          3D TIMELINE LEDGER // 03 ROLES
        </div>
      </div>

      {/* Desktop Ruled Tech Table: Period | Role | Organization | Scope */}
      <div className="hidden md:block rounded-xl border border-indigo-200/90 bg-white/90 overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-indigo-200 bg-slate-900 text-slate-100 font-mono text-xs uppercase tracking-[0.14em]">
              <th className="py-3.5 px-4 border-r border-slate-700 w-48 font-bold text-cyan-300">
                Period
              </th>
              <th className="py-3.5 px-4 border-r border-slate-700 w-56 font-bold">Role</th>
              <th className="py-3.5 px-4 border-r border-slate-700 w-72 font-bold">
                Organization
              </th>
              <th className="py-3.5 px-4 font-bold">Scope &amp; Stack</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {experienceRows.map((row) => (
              <tr
                key={row.id}
                className="hover:bg-indigo-50/50 transition-colors align-top group"
              >
                <td className="py-5 px-4 border-r border-slate-200 font-mono text-xs uppercase tracking-[0.08em] text-indigo-600 font-bold">
                  <div>{row.period}</div>
                  <span className="inline-flex items-center gap-1 mt-2 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-[10px] text-cyan-700">
                    <CheckCircle2 size={10} />
                    {row.status}
                  </span>
                </td>
                <td className="py-5 px-4 border-r border-slate-200 font-display text-xl font-bold text-slate-900 tracking-tight">
                  {row.role}
                </td>
                <td className="py-5 px-4 border-r border-slate-200 font-mono text-xs uppercase tracking-[0.06em] text-slate-700 leading-relaxed font-semibold">
                  {row.organization}
                </td>
                <td className="py-5 px-4 space-y-3">
                  <p className="font-sans text-[16px] leading-[1.6] text-slate-700">
                    {row.scope}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {row.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-md bg-slate-100 group-hover:bg-indigo-100/80 text-slate-700 group-hover:text-indigo-800 font-mono text-[11px] font-medium transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile 3D Tilt Stacked Cards */}
      <div className="md:hidden space-y-4">
        {experienceRows.map((row) => (
          <article
            key={row.id}
            className="tech-card-3d rounded-xl border border-indigo-200 bg-white p-4 space-y-2.5"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-2 font-mono text-xs uppercase tracking-[0.1em]">
              <span className="text-indigo-600 font-bold">{row.period}</span>
              <span className="px-2 py-0.5 rounded bg-cyan-50 text-cyan-700 border border-cyan-200 text-[10px] font-bold">
                {row.status}
              </span>
            </div>
            <h3 className="font-display text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <Briefcase size={18} className="text-indigo-600" />
              <span>{row.role}</span>
            </h3>
            <div className="font-mono text-xs uppercase tracking-[0.06em] text-slate-600 font-semibold">
              {row.organization}
            </div>
            <p className="font-sans text-[16px] leading-[1.6] text-slate-700 pt-2 border-t border-slate-100">
              {row.scope}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {row.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-mono text-[10px] font-semibold"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Experience;