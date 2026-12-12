import React, { useEffect, useRef } from 'react';
import { Calendar } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

interface WorkRole {
  id: string;
  kind: 'Full-time' | 'Teaching' | 'Internship';
  period: string;
  role: string;
  organization: string;
  description: string;
  stack: string;
  calendarYear: number;
  activeMonths: number[];
  durationLabel: string;
  isCurrent?: boolean;
}

const WORK_ROLES: WorkRole[] = [
  {
    id: 'cag-yp',
    kind: 'Full-time',
    period: 'Sep 2026 – Present',
    role: 'Young Professional, Data Analytics & Visualisation',
    organization: 'C&AG of India, RDAC (Railway Wing)',
    description:
      'Designed an Excel dashboard prototype, developed data collection toolkits, standardised application names with Python and Excel, built a React office mapping portal and compiled datasets and training records.',
    stack: 'Python · Excel · React · Data Toolkits',
    calendarYear: 2026,
    activeMonths: [8, 9, 10, 11],
    durationLabel: '4 mos · Current',
    isCurrent: true,
  },
  {
    id: 'dics-faculty',
    kind: 'Teaching',
    period: 'Jul 2026 – Sep 2026',
    role: 'Software Faculty',
    organization: 'Delhi Institute of Computer Science',
    description:
      'Trained students in Python, C, C++, Java, SQL and data analytics, and taught data science, machine learning, DSA, IoT, operating systems and databases through lectures and labs.',
    stack: 'Python · C++ · Java · SQL · ML · DSA',
    calendarYear: 2026,
    activeMonths: [6, 7, 8],
    durationLabel: '3 mos',
  },
  {
    id: 'cag-intern',
    kind: 'Internship',
    period: 'Jan 2026 – Jul 2026',
    role: 'Data Analytics Intern',
    organization: 'Office of the C&AG of India (CDMA)',
    description:
      'Built KNIME workflows for validation, anomaly detection, duplicates and reconciliation, created REST APIs moving data into AWS S3, ran SQL analysis and evaluated LLMs and vision language models.',
    stack: 'KNIME · REST APIs · AWS S3 · SQL · LLMs / VLMs',
    calendarYear: 2026,
    activeMonths: [0, 1, 2, 3, 4, 5, 6],
    durationLabel: '7 mos',
  },
];

const TenureMiniCalendar: React.FC<{ role: WorkRole }> = ({ role }) => {
  const firstActive = role.activeMonths[0];
  const lastActive = role.activeMonths[role.activeMonths.length - 1];

  return (
    <div
      className="rounded-[14px] border border-[#DFE4DD] bg-[#FAFBF9] p-4 sm:p-5 h-full flex flex-col justify-between"
      aria-label={`${role.role} tenure calendar for ${role.calendarYear}: ${role.period}`}
    >
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E6E9E4]">
        <div className="inline-flex items-center gap-2 font-mono text-[12.5px] font-semibold text-[#16181A]">
          <Calendar className="w-3.5 h-3.5 text-[#14261F]" />
          <span className="tabular-nums">{role.calendarYear}</span>
        </div>
        <span className="font-mono text-[11.5px] font-medium text-[#5A625E] tabular-nums">
          {role.durationLabel}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-1.5 my-3.5">
        {MONTHS.map((month, idx) => {
          const isActive = role.activeMonths.includes(idx);
          const isBoundary = idx === firstActive || idx === lastActive;
          return (
            <div
              key={month}
              className={`relative rounded-[8px] py-2 text-center font-mono text-[11.5px] tabular-nums transition-colors ${
                isActive
                  ? 'bg-[#14261F] text-[#F0F1EF] font-semibold'
                  : 'bg-[#EEF0EC] text-[#8E9591] font-normal'
              }`}
              title={
                isActive
                  ? `${month} ${role.calendarYear} — Active role`
                  : `${month} ${role.calendarYear}`
              }
            >
              <span>{month}</span>
              {isActive && isBoundary && (
                <span
                  aria-hidden="true"
                  className={`block mx-auto mt-0.5 w-1 h-1 rounded-full ${
                    idx === lastActive && role.isCurrent ? 'bg-[#5BD69C]' : 'bg-[#DFD8A9]'
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="pt-2.5 border-t border-[#E6E9E4] flex items-center justify-between font-mono text-[11px] text-[#636B67]">
        <span>
          {MONTHS[firstActive]} – {role.isCurrent ? 'Now' : MONTHS[lastActive]}
        </span>
        <span>Active tenure</span>
      </div>
    </div>
  );
};

const Experience: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const workCards = sectionRef.current?.querySelectorAll('[data-work-card]');
      if (workCards && workCards.length) {
        workCards.forEach((card) => {
          gsap.from(card, {
            y: 14,
            opacity: 0,
            duration: 0.55,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              once: true,
            },
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="bg-[#F0F1EF] text-[#16181A] py-20 sm:py-28"
    >
      <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[12px] font-medium tracking-[0.14em] uppercase text-[#5A625E]">
              Work &amp; Internships
            </p>
            <h2 className="mt-2 font-display font-extrabold text-[44px] sm:text-[60px] lg:text-[72px] leading-[0.98] tracking-[-0.04em] text-[#16181A]">
              Experience
            </h2>
          </div>
          <p className="text-[14.5px] leading-[1.64] text-[#4B514E] max-w-[380px] text-justify [hyphens:auto]">
            Roles across government data analytics, software teaching, and engineering—mapped month
            by month.
          </p>
        </div>

        <div className="mt-10 sm:mt-12 space-y-6">
          {WORK_ROLES.map((item) => (
            <article
              key={item.id}
              data-work-card
              className="rounded-[20px] bg-white border border-[#E0E4DE] p-6 sm:p-8 lg:p-9 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch transition-colors hover:border-[#BFC7C1]"
            >
              {/* Left Side: Job / Internship Post */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[12px] font-medium text-[#6C7175]">
                    <span className="font-semibold text-[#14261F]">{item.kind}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{item.period}</span>
                  </div>

                  <h3 className="mt-2.5 font-display font-extrabold text-[23px] sm:text-[27px] leading-[1.14] tracking-[-0.025em] text-[#16181A]">
                    {item.role}
                  </h3>

                  <p className="mt-1.5 text-[15px] font-bold text-[#14261F]">{item.organization}</p>

                  <p className="mt-3.5 text-[15px] leading-[1.68] text-[#45494C] text-justify [hyphens:auto]">
                    {item.description}
                  </p>
                </div>

                <p className="mt-5 pt-3.5 border-t border-[#ECEFE9] font-mono text-[12px] font-medium text-[#14261F]">
                  {item.stack}
                </p>
              </div>

              {/* Right Side: Compact Tenure Mini Calendar */}
              <div className="lg:col-span-5">
                <TenureMiniCalendar role={item} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;