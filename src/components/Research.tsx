import React, { Suspense, lazy, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TiltCard from './TiltCard';

gsap.registerPlugin(ScrollTrigger);

const HelloAIBook3D = lazy(() => import('./ThreeCanvas/HelloAIBook3D'));

const BookFallback: React.FC = () => (
  <div className="mx-auto w-[250px] sm:w-[275px] aspect-[10/13.6] relative select-none">
    <div className="absolute inset-y-0 left-0 w-3 bg-[#841C39] rounded-l-[4px]" />
    <div className="absolute top-[5px] bottom-[5px] right-0 w-[10px] bg-[#EFECE5] rounded-r-[2px]" />
    <div className="absolute inset-y-0 left-2 right-[8px] bg-[#A8264A] rounded-r-[3px] p-7 flex flex-col justify-between">
      <div className="font-display font-extrabold text-[44px] leading-[0.98] tracking-[-0.03em] text-white">
        Hello
        <br />
        AI
      </div>
      <div className="text-[14px] font-medium text-[#F5D6DF]">Kasak</div>
    </div>
  </div>
);

const PAPERS = [
  {
    venue: 'IJEDR · Nov 2025',
    title: 'Nutricaree: Bridging Nutrition Science and Digital Wellness',
    detail: 'Vol. 13, Issue 4',
    href: 'https://www.ijedr.org/',
  },
  {
    venue: 'IJPREMS · Nov 2024',
    title: 'Data Science Solutions for Next Generation Cities',
    detail: 'Vol. 04, Issue 11, pp. 928–930',
    href: 'https://www.ijprems.com/',
  },
  {
    venue: 'NCBISF 2024 · Presented',
    title: 'Image to Pencil Recognition using Machine Learning and OpenCV',
    detail: 'Conference paper',
    href: 'https://github.com/jyotirana2005/Image-to-Pencil-Recognition-Using-ML-OpenCV',
  },
];

const Research: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const papersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (copyRef.current) {
        gsap.fromTo(
          copyRef.current,
          { transformPerspective: 1200, rotateY: -10, rotateX: 8, y: 36, transformOrigin: '0% 50%' },
          {
            transformPerspective: 1200,
            rotateY: 0,
            rotateX: 0,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: copyRef.current,
              start: 'top 92%',
              end: 'top 44%',
              scrub: 0.55,
            },
          }
        );
      }

      if (papersRef.current) {
        const cards = papersRef.current.querySelectorAll<HTMLDivElement>('[data-paper-card]');
        cards.forEach((card, idx) => {
          const yaw = (idx - 1) * -10;
          gsap.fromTo(
            card,
            {
              transformPerspective: 1200,
              rotateX: 26,
              rotateY: yaw,
              y: 52,
              scale: 0.94,
              transformOrigin: '50% 100%',
            },
            {
              transformPerspective: 1200,
              rotateX: 0,
              rotateY: 0,
              y: 0,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: papersRef.current,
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
      id="writing"
      ref={sectionRef}
      className="bg-[#14261F] text-[#F0F1EF] py-20 sm:py-28 perspective-stage"
    >
      <div className="max-w-[1160px] mx-auto px-6 sm:px-10 preserve-3d">
        {/* Top spread: 3D hardcover book + "I wrote a book." */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <Suspense fallback={<BookFallback />}>
              <HelloAIBook3D />
            </Suspense>
          </div>

          <div ref={copyRef} className="lg:col-span-7 space-y-6 scroll-3d-item">
            <h2 className="font-display font-extrabold text-[48px] sm:text-[64px] lg:text-[74px] leading-[0.96] tracking-[-0.04em] text-white">
              I wrote a
              <br />
              book.
            </h2>

            <p className="text-[16px] sm:text-[17px] leading-[1.6] text-[#DCE1DD] max-w-[560px]">
              Hello AI: A Friendly Introduction to Machine Learning, published by Eliva Press. It
              is written for students and beginners who want the ideas in plain language before the
              maths gets heavy.
            </p>

            <div className="pt-1">
              <a
                href="https://www.amazon.in/dp/9999331718"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[#F0F1EF] text-[#16181A] px-7 py-3.5 text-[14.5px] font-bold hover:bg-white transition-colors min-h-[46px]"
              >
                Find it on Amazon
              </a>
            </div>
          </div>
        </div>

        {/* Three research paper cards */}
        <div
          ref={papersRef}
          className="mt-16 sm:mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 perspective-stage-tight"
        >
          {PAPERS.map((paper) => (
            <div key={paper.title} data-paper-card className="h-full scroll-3d-item">
              <TiltCard className="h-full">
                <a
                  href={paper.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full rounded-[20px] bg-white text-[#16181A] p-7 sm:p-8 hover:bg-[#F7F8F6] transition-colors"
                >
                  <p className="text-[13px] font-medium text-[#6C7175]">{paper.venue}</p>
                  <h3 className="mt-3 font-display font-extrabold text-[20px] leading-[1.22] tracking-[-0.02em] text-[#16181A]">
                    {paper.title}
                  </h3>
                  <p className="mt-3 text-[14px] text-[#45494C]">{paper.detail}</p>
                </a>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Research;
