import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TiltCard from './TiltCard';

gsap.registerPlugin(ScrollTrigger);

const STATEMENT_WORDS =
  'For me, learning was never just about knowing more. It was about making what I know easier for someone else to understand.'.split(
    ' '
  );

const WHAT_I_DO = [
  {
    index: '01',
    title: 'Data analytics',
    stack: 'Excel · Power BI · SQL · KNIME',
    description:
      'Cleaning, validation, ETL pipelines, anomaly checks, and decision-ready dashboards.',
  },
  {
    index: '02',
    title: 'Machine learning',
    stack: 'Scikit-learn · OpenCV · LLMs',
    description:
      'Regression, classification, clustering, NLP, computer vision, and VLM evaluation.',
  },
  {
    index: '03',
    title: 'Web engineering',
    stack: 'React · JavaScript · HTML · CSS',
    description:
      'Interactive mapping portals, responsive web applications, and clean UI architecture.',
  },
  {
    index: '04',
    title: 'Technical teaching',
    stack: 'Python · C++ · Java · DSA',
    description:
      'Classroom labs and mentoring across programming, databases, OS, ML, and IoT.',
  },
];

const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !statementRef.current) return;

    const wordEls = statementRef.current.querySelectorAll<HTMLSpanElement>('[data-about-word]');
    if (!wordEls.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordEls,
        { color: '#B5B9B5' },
        {
          color: '#16181A',
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: statementRef.current,
            start: 'top 82%',
            end: 'bottom 45%',
            scrub: 0.5,
          },
        }
      );

      const whatCards = sectionRef.current?.querySelectorAll('[data-what-card]');
      if (whatCards && whatCards.length) {
        gsap.from(whatCards, {
          y: 14,
          opacity: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: whatCards[0],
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
      id="about"
      ref={sectionRef}
      className="bg-[#F0F1EF] text-[#16181A] pt-20 sm:pt-28 pb-16 sm:pb-24"
    >
      <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
        {/* Oversized personal philosophy statement with scroll-scrubbed word darkening */}
        <h2
          ref={statementRef}
          className="font-display font-extrabold text-[30px] sm:text-[44px] lg:text-[52px] leading-[1.09] tracking-[-0.035em] text-[#16181A] max-w-[1000px]"
        >
          {STATEMENT_WORDS.map((word, index) => (
            <React.Fragment key={`${word}-${index}`}>
              <span data-about-word className="inline-block">
                {word}
              </span>
              {index < STATEMENT_WORDS.length - 1 ? ' ' : ''}
            </React.Fragment>
          ))}
        </h2>

        {/* Personal signature quote */}
        <blockquote className="mt-7 sm:mt-8 pt-6 border-t border-[#D6DBD4] max-w-[820px]">
          <p className="font-serifAuthor italic font-medium text-[25px] sm:text-[31px] leading-[1.28] text-[#14261F]">
            “For me, knowledge becomes more valuable when it doesn’t end with me.”
          </p>
        </blockquote>

        {/* Two narrative columns — cleanly justified */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14 text-[15px] sm:text-[16px] leading-[1.7] text-[#35393C]">
          <p className="text-justify [hyphens:auto]">
            I’m Kasak. I graduated in Artificial Intelligence &amp; Data Science in 2026 and now
            work as a Young Professional in data analytics and visualisation at the C&amp;AG of
            India. My days are Python, SQL, Power BI, Excel and KNIME: cleaning records, matching
            names that should match, and building dashboards that answer a question quickly.
          </p>
          <p className="text-justify [hyphens:auto]">
            Outside that, I like explaining things. I wrote <em>Hello AI</em> for people meeting
            machine learning for the first time, taught programming and data science at the Delhi
            Institute of Computer Science, and mentored hackathon teams. I also enjoy design, from
            web interfaces to campaign graphics for NSS.
          </p>
        </div>

        {/* Four engineering capability cards */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHAT_I_DO.map((item) => (
            <div key={item.title} data-what-card className="h-full">
              <TiltCard className="rounded-[18px] bg-white border border-[#E0E4DE] px-6 py-7 min-h-[225px] h-full flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[12px] font-medium text-[#6C7470] tabular-nums">
                    {item.index}
                  </span>
                  <h3 className="mt-2 font-display font-extrabold text-[21px] leading-[1.15] tracking-[-0.025em] text-[#16181A]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.6] text-[#45494C] text-justify [hyphens:auto]">
                    {item.description}
                  </p>
                </div>
                <p className="mt-5 pt-3 border-t border-[#ECEFE9] font-mono text-[11px] font-medium text-[#14261F]">
                  {item.stack}
                </p>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;