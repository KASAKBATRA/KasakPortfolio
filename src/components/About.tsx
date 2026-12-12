import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TiltCard from './TiltCard';

gsap.registerPlugin(ScrollTrigger);

const STATEMENT_WORDS =
  'I started with curiosity about how machines learn. Since then I have studied AI, published research, written a book, taught classrooms and built tools people can click.'.split(
    ' '
  );

const WHAT_I_DO = [
  {
    title: 'Data analytics',
    description:
      'Cleaning, validation, ETL and dashboards in Excel, Power BI, SQL and KNIME.',
  },
  {
    title: 'Machine learning',
    description:
      'Regression, classification, clustering, NLP, OpenCV and LLM/VLM evaluation.',
  },
  {
    title: 'Web building',
    description:
      'Web design and development with React, JavaScript, HTML and CSS.',
  },
  {
    title: 'Teaching',
    description:
      'Python, C++, Java, SQL, DSA, operating systems, databases and IoT.',
  },
];

const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLHeadingElement>(null);
  const cardsGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (statementRef.current) {
        const wordEls = statementRef.current.querySelectorAll<HTMLSpanElement>('[data-about-word]');
        if (wordEls.length) {
          gsap.fromTo(
            wordEls,
            { color: '#B5B9B5' },
            {
              color: '#16181A',
              stagger: 0.08,
              ease: 'none',
              scrollTrigger: {
                trigger: statementRef.current,
                start: 'top 84%',
                end: 'bottom 45%',
                scrub: 0.5,
              },
            }
          );
        }

        // Subtle 3D tilt-forward on the headline plane as you scroll into About
        gsap.fromTo(
          statementRef.current,
          { rotateX: 16, y: 32, z: -70, transformOrigin: '50% 0%' },
          {
            rotateX: 0,
            y: 0,
            z: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: statementRef.current,
              start: 'top 92%',
              end: 'top 38%',
              scrub: 0.6,
            },
          }
        );
      }

      if (cardsGridRef.current) {
        const cardWrappers = cardsGridRef.current.querySelectorAll<HTMLDivElement>('[data-about-card]');
        cardWrappers.forEach((card, idx) => {
          const sideYaw = (idx - 1.5) * -7;
          gsap.fromTo(
            card,
            {
              rotateX: 28,
              rotateY: sideYaw,
              y: 54,
              z: -95,
              scale: 0.94,
              transformOrigin: '50% 100%',
            },
            {
              rotateX: 0,
              rotateY: 0,
              y: 0,
              z: 0,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: cardsGridRef.current,
                start: `top ${94 - idx * 3}%`,
                end: `top ${46 - idx * 3}%`,
                scrub: 0.55,
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-[#F0F1EF] text-[#16181A] pt-20 sm:pt-28 pb-16 sm:pb-24 perspective-stage"
    >
      <div className="max-w-[1160px] mx-auto px-6 sm:px-10 preserve-3d">
        {/* Oversized statement with scroll-scrubbed word darkening & 3D plane rise */}
        <h2
          ref={statementRef}
          className="font-display font-extrabold text-[30px] sm:text-[44px] lg:text-[52px] leading-[1.08] tracking-[-0.035em] text-[#16181A] max-w-[980px] scroll-3d-item"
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

        {/* Two narrative columns */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14 text-[15px] sm:text-[16px] leading-[1.65] text-[#35393C]">
          <p>
            I’m Kasak. I graduated in Artificial Intelligence &amp; Data Science in 2026 and
            now work as a Young Professional in data analytics and visualisation at the C&amp;AG of
            India. My days are Python, SQL, Power BI, Excel and KNIME: cleaning records, matching
            names that should match, and building dashboards that answer a question quickly.
          </p>
          <p>
            Outside that, I like explaining things. I wrote <em>Hello AI</em> for people meeting
            machine learning for the first time, taught programming and data science at the Delhi
            Institute of Computer Science, and mentored hackathon teams. I also enjoy design, from
            web interfaces to campaign graphics for NSS.
          </p>
        </div>

        {/* Four "what I do" white cards with scroll-driven 3D hinge unfold */}
        <div
          ref={cardsGridRef}
          className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 perspective-stage-tight"
        >
          {WHAT_I_DO.map((item) => (
            <div key={item.title} data-about-card className="scroll-3d-item">
              <TiltCard className="rounded-[20px] bg-white px-7 py-8 min-h-[210px] h-full flex flex-col justify-start">
                <h3 className="font-display font-extrabold text-[22px] leading-[1.15] tracking-[-0.025em] text-[#16181A]">
                  {item.title}
                </h3>
                <p className="mt-3.5 text-[14.5px] leading-[1.55] text-[#45494C]">
                  {item.description}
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