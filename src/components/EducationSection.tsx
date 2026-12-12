import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface EducationItem {
  index: string;
  period: string;
  degree: string;
  institution: string;
  score: string;
  note: string;
}

const EDUCATION_ITEMS: EducationItem[] = [
  {
    index: '01',
    period: '2022 – 2026',
    degree: 'B.Tech, Artificial Intelligence & Data Science',
    institution: 'Dr. Akhilesh Das Gupta Institute of Professional Studies (GGSIPU)',
    score: '94.5%',
    note: 'Graduated with distinction while publishing research papers, mentoring hackathon teams across Delhi NCR, and authoring Hello AI.',
  },
  {
    index: '02',
    period: '2022',
    degree: 'CBSE Class XII (Senior Secondary)',
    institution: 'Central Board of Secondary Education · New Delhi',
    score: '89%',
    note: 'Built a rigorous analytical foundation across mathematics, computer science, and structured technical problem solving.',
  },
  {
    index: '03',
    period: '2020',
    degree: 'CBSE Class X (Secondary)',
    institution: 'Central Board of Secondary Education · New Delhi',
    score: '84%',
    note: 'Early spark in science, logical reasoning, visual storytelling, and writing with clarity.',
  },
];

const EducationSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = sectionRef.current?.querySelectorAll('[data-edu-card]');
      if (cards && cards.length) {
        gsap.from(cards, {
          y: 14,
          opacity: 0,
          duration: 0.55,
          stagger: 0.07,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: cards[0],
            start: 'top 92%',
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative bg-[#14261F] text-[#F0F1EF] py-20 sm:py-28 overflow-hidden"
    >
      {/* Subtle architectural dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage: 'radial-gradient(rgba(91, 214, 156, 0.45) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative max-w-[1160px] mx-auto px-6 sm:px-10">
        {/* Sharp Geometric Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[12px] font-medium tracking-[0.14em] uppercase text-[#5BD69C]">
              Academic Foundation
            </p>
            <h2 className="mt-2 font-display font-extrabold text-[44px] sm:text-[60px] lg:text-[72px] leading-[0.98] tracking-[-0.04em] text-white">
              Education
            </h2>
          </div>

          <p className="text-[15px] leading-[1.65] text-[#C8D4CE] max-w-[430px] text-justify [hyphens:auto]">
            Qualified both GATE &amp; UGC NET in 2026 alongside graduating with 94.5% in Artificial
            Intelligence &amp; Data Science.
          </p>
        </div>

        {/* 3 Dark Engineering Academic Cards */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {EDUCATION_ITEMS.map((edu) => (
            <article
              key={edu.degree}
              data-edu-card
              className="rounded-[18px] bg-[#192F26]/90 border border-[#2A493B] p-7 sm:p-8 flex flex-col justify-between hover:border-[#5BD69C]/60 transition-colors"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3 pb-4 border-b border-[#274437]">
                  <span className="font-mono text-[12px] font-medium text-[#9BB2A7] tabular-nums">
                    {edu.index} · {edu.period}
                  </span>
                  <span className="font-mono font-semibold text-[24px] leading-none text-[#5BD69C] tabular-nums">
                    {edu.score}
                  </span>
                </div>

                <h3 className="mt-5 font-display font-extrabold text-[20px] sm:text-[21px] leading-[1.2] tracking-[-0.02em] text-white">
                  {edu.degree}
                </h3>
                <p className="mt-2 text-[13.5px] font-medium text-[#A9C6B8]">{edu.institution}</p>
              </div>

              <p className="mt-5 pt-4 border-t border-[#254034] text-[14px] leading-[1.65] text-[#CBD6D0] text-justify [hyphens:auto]">
                {edu.note}
              </p>
            </article>
          ))}
        </div>

        {/* Crisp Technical Credentials Strip */}
        <div className="mt-8 pt-6 border-t border-[#254035] flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-[12.5px] text-[#9BB2A7]">
          <span>National Credentials · 2026</span>
          <span className="font-semibold text-[#5BD69C]">
            GATE Qualified · UGC NET Qualified · NPTEL IIT Roorkee Top 2%
          </span>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
