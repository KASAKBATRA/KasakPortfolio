import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const QUALITIES = [
  {
    id: 'storyteller',
    tag: 'Python · SQL · Power BI',
    title: 'Analytical Storyteller',
    detail: 'Turns raw spreadsheets & audit logs into clear human narratives',
  },
  {
    id: 'builder',
    tag: 'ML · React · Mentorship',
    title: 'Curious Builder & Mentor',
    detail: 'Ships working AI tools & loves helping ideas click in classrooms',
  },
  {
    id: 'craft',
    tag: 'GeoPandas · KNIME · UI',
    title: 'Detail-Driven Visualiser',
    detail: 'Obsesses over clarity, clean dashboards & thoughtful design',
  },
];

const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const arrowsRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (arrowsRef.current) {
        const paths = arrowsRef.current.querySelectorAll<SVGPathElement>('[data-arrow-path]');
        paths.forEach((path, idx) => {
          const length = path.getTotalLength();
          gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
          gsap.to(path, {
            strokeDashoffset: 0,
            duration: 0.75,
            delay: 0.2 + idx * 0.12,
            ease: 'power2.out',
          });
        });

        const heads = arrowsRef.current.querySelectorAll<SVGPathElement>('[data-arrow-head]');
        gsap.from(heads, {
          opacity: 0,
          duration: 0.25,
          stagger: 0.12,
          delay: 0.65,
          ease: 'power2.out',
        });
      }

      const callouts = sectionRef.current?.querySelectorAll('[data-hero-callout]');
      if (callouts && callouts.length) {
        gsap.from(callouts, {
          opacity: 0,
          y: 10,
          duration: 0.55,
          stagger: 0.12,
          delay: 0.35,
          ease: 'power2.out',
        });
      }

      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        if (titleRef.current) {
          gsap.to(titleRef.current, {
            y: 50,
            opacity: 0.65,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector('#work');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative bg-[#14261F] text-[#F0F1EF] overflow-hidden pt-4 sm:pt-6"
    >
      {/* Subtle architectural engineering coordinate grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(91, 214, 156, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(91, 214, 156, 0.22) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 75% 70% at 50% 42%, black 20%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 70% at 50% 42%, black 20%, transparent 100%)',
        }}
      />

      <div className="relative max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Quiet technical specialization bar */}
        <div className="flex items-center justify-center gap-3 font-mono text-[11.5px] sm:text-[12px] tracking-[0.12em] uppercase text-[#8ADDB6]/90 mb-2">
          <span>AI &amp; Data Science</span>
          <span aria-hidden="true" className="text-[#46725E]">·</span>
          <span>Analytics &amp; ML</span>
          <span aria-hidden="true" className="text-[#46725E]">·</span>
          <span>New Delhi</span>
        </div>

        {/* Huge full-width display name behind the photo */}
        <div className="relative z-10 text-center select-none">
          <h1
            ref={titleRef}
            className="font-display font-extrabold uppercase text-[#F0F1EF] tracking-[-0.045em] leading-[0.86] whitespace-nowrap will-change-transform"
            style={{ fontSize: 'clamp(4.2rem, 18.5vw, 14.5rem)' }}
          >
            KASAK
          </h1>
        </div>

        {/* Locked Portrait + Precision Technical Arrows + Quality Callouts */}
        <div className="relative -mt-4 sm:-mt-8 md:-mt-14 lg:-mt-16 min-h-[540px] md:min-h-[575px] lg:min-h-[615px] flex flex-col md:block">
          {/* Center arched frame + cut-out portrait */}
          <div className="relative z-20 mx-auto w-[280px] sm:w-[340px] md:w-[380px] lg:w-[410px] h-[390px] sm:h-[460px] md:h-[560px] lg:h-[600px] flex items-end justify-center md:absolute md:left-1/2 md:-translate-x-1/2 md:bottom-0">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 top-0 rounded-t-[210px] bg-[#22332C] border-x border-t border-[#365749]/70"
            />
            <img
              src="/kasak-removebg-preview.png"
              alt="Kasak portrait"
              className="relative z-10 w-full h-[94%] object-contain object-bottom select-none pointer-events-none"
            />
          </div>

          {/* Precision curved callout arrows radiating from portrait nodes */}
          <svg
            ref={arrowsRef}
            viewBox="0 0 1240 600"
            fill="none"
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute inset-0 w-full h-full z-[25]"
            preserveAspectRatio="none"
          >
            {/* Arrow 1: Portrait upper-left -> Top-Left quality */}
            <path
              data-arrow-path
              d="M 442 225 C 390 175, 345 142, 286 146"
              stroke="#5BD69C"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeOpacity="0.85"
            />
            <path
              data-arrow-head
              d="M 297 137 L 283 146 L 296 156"
              stroke="#5BD69C"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity="0.85"
            />
            <circle cx="442" cy="225" r="7" stroke="#5BD69C" strokeOpacity="0.35" strokeWidth="1.2" />
            <circle cx="442" cy="225" r="3" fill="#5BD69C" />

            {/* Arrow 2: Portrait upper-right -> Top-Right quality */}
            <path
              data-arrow-path
              d="M 792 200 C 845 144, 892 118, 954 128"
              stroke="#5BD69C"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeOpacity="0.85"
            />
            <path
              data-arrow-head
              d="M 942 119 L 956 128 L 943 137"
              stroke="#5BD69C"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity="0.85"
            />
            <circle cx="792" cy="200" r="7" stroke="#5BD69C" strokeOpacity="0.35" strokeWidth="1.2" />
            <circle cx="792" cy="200" r="3" fill="#5BD69C" />

            {/* Arrow 3: Portrait mid-right -> Mid-Right quality */}
            <path
              data-arrow-path
              d="M 804 358 C 858 340, 896 322, 952 332"
              stroke="#5BD69C"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeOpacity="0.85"
            />
            <path
              data-arrow-head
              d="M 941 323 L 955 332 L 941 341"
              stroke="#5BD69C"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity="0.85"
            />
            <circle cx="804" cy="358" r="7" stroke="#5BD69C" strokeOpacity="0.35" strokeWidth="1.2" />
            <circle cx="804" cy="358" r="3" fill="#5BD69C" />
          </svg>

          {/* Top-left quality callout */}
          <div
            data-hero-callout
            className="hidden md:block absolute z-30 left-2 lg:left-4 top-[11%] max-w-[265px] lg:max-w-[285px]"
          >
            <div className="border-b border-[#345B4A] pb-3.5">
              <div className="font-mono text-[11px] tracking-[0.06em] text-[#5BD69C]">
                {QUALITIES[0].tag}
              </div>
              <div className="mt-1 font-display font-bold text-[21px] lg:text-[23px] leading-[1.12] tracking-[-0.02em] text-[#F5F7F5]">
                {QUALITIES[0].title}
              </div>
              <p className="mt-1.5 text-[13.5px] leading-[1.52] text-[#C8D4CE]">
                {QUALITIES[0].detail}
              </p>
            </div>
          </div>

          {/* Top-right quality callout */}
          <div
            data-hero-callout
            className="hidden md:block absolute z-30 right-2 lg:right-4 top-[9%] max-w-[265px] lg:max-w-[285px] text-left"
          >
            <div className="border-b border-[#345B4A] pb-3.5">
              <div className="font-mono text-[11px] tracking-[0.06em] text-[#5BD69C]">
                {QUALITIES[1].tag}
              </div>
              <div className="mt-1 font-display font-bold text-[21px] lg:text-[23px] leading-[1.12] tracking-[-0.02em] text-[#F5F7F5]">
                {QUALITIES[1].title}
              </div>
              <p className="mt-1.5 text-[13.5px] leading-[1.52] text-[#C8D4CE]">
                {QUALITIES[1].detail}
              </p>
            </div>
          </div>

          {/* Mid-right quality callout */}
          <div
            data-hero-callout
            className="hidden md:block absolute z-30 right-2 lg:right-4 top-[46%] max-w-[265px] lg:max-w-[285px] text-left"
          >
            <div className="border-b border-[#345B4A] pb-3.5">
              <div className="font-mono text-[11px] tracking-[0.06em] text-[#5BD69C]">
                {QUALITIES[2].tag}
              </div>
              <div className="mt-1 font-display font-bold text-[21px] lg:text-[23px] leading-[1.12] tracking-[-0.02em] text-[#F5F7F5]">
                {QUALITIES[2].title}
              </div>
              <p className="mt-1.5 text-[13.5px] leading-[1.52] text-[#C8D4CE]">
                {QUALITIES[2].detail}
              </p>
            </div>
          </div>

          {/* Mobile quality callouts */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-7 md:hidden relative z-30">
            {QUALITIES.map((item) => (
              <div
                key={item.id}
                className="border-t border-[#345B4A] pt-3.5 flex items-start gap-2.5"
              >
                <svg
                  viewBox="0 0 28 24"
                  fill="none"
                  aria-hidden="true"
                  className="w-6 h-5 shrink-0 mt-1 text-[#5BD69C]"
                >
                  <path
                    d="M3 18 C 8 9, 15 6, 24 8"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                  <path
                    d="M19 4 L 25 8 L 20 13"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div>
                  <div className="font-mono text-[10.5px] text-[#5BD69C]">{item.tag}</div>
                  <div className="mt-0.5 font-display font-bold text-[19px] leading-[1.15] text-[#F5F7F5]">
                    {item.title}
                  </div>
                  <p className="mt-1 text-[13px] leading-[1.5] text-[#C8D4CE]">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom-left intro + CTA */}
          <div className="relative z-30 mt-8 pb-10 md:mt-0 md:pb-0 md:absolute md:left-0 lg:left-2 md:bottom-10 max-w-[310px]">
            <p className="font-handwriting text-[28px] sm:text-[31px] leading-[1.12] text-[#DFD8A9]">
              Hi! I analyse, build, write and teach.
            </p>
            <p className="mt-3 text-[14px] leading-[1.58] text-[#DCE1DD]">
              Data analyst and AI graduate from New Delhi, turning messy datasets into reliable
              models, dashboards, and web tools.
            </p>
            <div className="mt-5">
              <a
                href="#work"
                onClick={scrollToWork}
                className="inline-flex items-center gap-2 rounded-[12px] bg-[#5BD69C] text-[#0B1E16] px-6 py-3 text-[14px] font-bold tracking-[-0.01em] hover:bg-[#77EBB4] transition-colors min-h-[44px]"
              >
                <span>Explore my work</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;