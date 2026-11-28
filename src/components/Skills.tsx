import React from 'react';

interface SkillLedgerRow {
  code: string;
  category: string;
  tools: string;
}

const skillRows: SkillLedgerRow[] = [
  {
    code: 'CAT-01',
    category: 'Languages',
    tools: 'Python, SQL, R, Java',
  },
  {
    code: 'CAT-02',
    category: 'Analytics & BI',
    tools: 'KNIME, Power BI, Automated Audit Validation, ETL Pipelines',
  },
  {
    code: 'CAT-03',
    category: 'ML & AI',
    tools: 'Machine Learning, OpenCV, GeoPandas, Scikit-learn, Pandas',
  },
  {
    code: 'CAT-04',
    category: 'Data & Cloud',
    tools: 'AWS S3, MySQL, REST APIs (NREGA & GeM Integrations)',
  },
];

const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      aria-labelledby="aud-04-heading"
      className="py-16 sm:py-24 border-b-2 border-[#111827]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Section Reference Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 mb-8 border-b-2 border-[#111827]">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#7A1F2B] font-bold">
              REF // AUD-04
            </div>
            <h2
              id="aud-04-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-[-0.03em] uppercase mt-1"
            >
              AUD-04 Skills
            </h2>
          </div>
          <div className="font-mono text-xs uppercase tracking-[0.12em] text-[#374151]">
            TECHNICAL CAPABILITY MATRIX
          </div>
        </div>

        {/* Desktop Table: Categories on the Left, Tool Names on the Right, Separated by Hairlines */}
        <div className="hidden sm:block border-2 border-[#111827] bg-[#F4F1EA]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-[#111827] bg-[#ECE7DC] font-mono text-xs uppercase tracking-[0.14em] text-[#111827]">
                <th className="py-3.5 px-5 border-r border-[#111827] w-28 font-bold">Ref</th>
                <th className="py-3.5 px-5 border-r border-[#111827] w-64 font-bold">Category</th>
                <th className="py-3.5 px-5 font-bold">Verified Tools &amp; Methods</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#111827]">
              {skillRows.map((row) => (
                <tr key={row.code} className="hover:bg-[#ECE7DC]/70 transition-colors">
                  <td className="py-5 px-5 border-r border-[#111827] font-mono text-xs uppercase tracking-[0.12em] text-[#7A1F2B] font-bold">
                    {row.code}
                  </td>
                  <td className="py-5 px-5 border-r border-[#111827] font-display text-xl font-bold text-[#111827]">
                    {row.category}
                  </td>
                  <td className="py-5 px-5 font-mono text-sm text-[#111827] tracking-wide">
                    {row.tools}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards (No Horizontal Scroll) */}
        <div className="sm:hidden space-y-3">
          {skillRows.map((row) => (
            <div
              key={row.code}
              className="border-2 border-[#111827] bg-[#F4F1EA] p-4 space-y-1.5"
            >
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7A1F2B] font-bold">
                {row.code} // {row.category}
              </div>
              <div className="font-mono text-sm text-[#111827] pt-1 border-t border-[#C7C1B4]">
                {row.tools}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;