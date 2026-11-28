import React from 'react';

interface LedgerExperienceRow {
  id: string;
  period: string;
  role: string;
  organization: string;
  scope: string;
}

const experienceRows: LedgerExperienceRow[] = [
  {
    id: 'AUD-01-A',
    period: 'Sep 2026 – Present',
    role: 'Young Professional',
    organization: 'Office of the Comptroller & Auditor General of India (CAG)',
    scope: 'Data analytics, remote audit, anomaly detection, SQL, Python.',
  },
  {
    id: 'AUD-01-B',
    period: 'Jul – Sep 2026',
    role: 'Software Faculty',
    organization: 'Delhi Institute of Computer Science',
    scope: 'Python, ML, DSA, DBMS.',
  },
  {
    id: 'AUD-01-C',
    period: 'Jan – Jul 2026',
    role: 'Data Analytics Intern',
    organization: 'Office of the Comptroller & Auditor General of India (CAG)',
    scope: 'KNIME audit workflows, REST APIs for NREGA and GeM, AWS S3 integration.',
  },
];

const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      aria-labelledby="aud-01-heading"
      className="py-16 sm:py-24 border-b-2 border-[#111827]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Section Reference Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 mb-8 border-b-2 border-[#111827]">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#7A1F2B] font-bold">
              REF // AUD-01
            </div>
            <h2
              id="aud-01-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-[-0.03em] uppercase mt-1"
            >
              AUD-01 Experience
            </h2>
          </div>
          <div className="font-mono text-xs uppercase tracking-[0.12em] text-[#374151]">
            SCHEDULE OF APPOINTMENTS // 03 ENTRIES
          </div>
        </div>

        {/* Desktop Ruled Table: Period | Role | Organization | Scope */}
        <div className="hidden md:block border-2 border-[#111827] bg-[#F4F1EA]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-[#111827] bg-[#ECE7DC] font-mono text-xs uppercase tracking-[0.14em] text-[#111827]">
                <th className="py-3.5 px-4 border-r border-[#111827] w-48 font-bold">Period</th>
                <th className="py-3.5 px-4 border-r border-[#111827] w-56 font-bold">Role</th>
                <th className="py-3.5 px-4 border-r border-[#111827] w-72 font-bold">Organization</th>
                <th className="py-3.5 px-4 font-bold">Scope</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#111827]">
              {experienceRows.map((row) => (
                <tr
                  key={row.id}
                  className="hover:bg-[#ECE7DC]/70 transition-colors align-top"
                >
                  <td className="py-5 px-4 border-r border-[#111827] font-mono text-xs uppercase tracking-[0.08em] text-[#7A1F2B] font-semibold">
                    {row.period}
                  </td>
                  <td className="py-5 px-4 border-r border-[#111827] font-display text-xl font-bold text-[#111827] tracking-tight">
                    {row.role}
                  </td>
                  <td className="py-5 px-4 border-r border-[#111827] font-mono text-xs uppercase tracking-[0.06em] text-[#111827] leading-relaxed">
                    {row.organization}
                  </td>
                  <td className="py-5 px-4 font-sans text-[17px] leading-[1.6] text-[#1F2937]">
                    {row.scope}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards (No Horizontal Scroll) */}
        <div className="md:hidden space-y-4">
          {experienceRows.map((row) => (
            <article
              key={row.id}
              className="border-2 border-[#111827] bg-[#F4F1EA] p-4 space-y-2.5"
            >
              <div className="flex items-center justify-between border-b border-[#C7C1B4] pb-2 font-mono text-xs uppercase tracking-[0.1em]">
                <span className="text-[#7A1F2B] font-bold">{row.period}</span>
                <span className="text-[#374151]">{row.id}</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[#111827] tracking-tight">
                {row.role}
              </h3>
              <div className="font-mono text-xs uppercase tracking-[0.06em] text-[#111827] font-medium">
                {row.organization}
              </div>
              <p className="font-sans text-[17px] leading-[1.6] text-[#1F2937] pt-1 border-t border-[#C7C1B4]">
                {row.scope}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;