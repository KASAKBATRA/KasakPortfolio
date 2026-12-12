import React, { Suspense, lazy, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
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
      <div className="font-serifAuthor font-semibold text-[44px] leading-[0.98] tracking-[-0.02em] text-white">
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

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const revealItems = sectionRef.current?.querySelectorAll('[data-author-reveal]');
      if (revealItems && revealItems.length) {
        gsap.from(revealItems, {
          y: 14,
          opacity: 0,
          duration: 0.55,
          stagger: 0.07,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            once: true,
          },
        });
      }

      const paperCards = sectionRef.current?.querySelectorAll('[data-paper-card]');
      if (paperCards && paperCards.length) {
        gsap.from(paperCards, {
          y: 14,
          opacity: 0,
          duration: 0.55,
          stagger: 0.07,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: paperCards[0],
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
      id="writing"
      ref={sectionRef}
      className="bg-[#14261F] text-[#F0F1EF] py-20 sm:py-28"
    >
      <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
        {/* Top spread: 3D hardcover book + Author's Space literary copy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div data-author-reveal className="lg:col-span-5 flex justify-center">
            <Suspense fallback={<BookFallback />}>
              <HelloAIBook3D />
            </Suspense>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div
              data-author-reveal
              className="flex items-center gap-3 text-[12px] font-medium tracking-[0.2em] uppercase text-[#8ADDB6]"
            >
              <span>The Author’s Space</span>
              <span aria-hidden="true" className="h-[1px] w-14 bg-[#315D48]" />
            </div>

            <h2
              data-author-reveal
              className="font-serifAuthor font-medium text-[46px] sm:text-[62px] lg:text-[72px] leading-[0.98] tracking-[-0.015em] text-[#F5F1E7] [text-wrap:balance]"
            >
              Beyond the data,
              <br />
              there are{' '}
              <span className="italic font-semibold text-[#5BD69C]">stories.</span>
            </h2>

            <p
              data-author-reveal
              className="text-[16px] sm:text-[17px] leading-[1.7] text-[#DCE1DD] max-w-[580px] text-justify [hyphens:auto]"
            >
              I’m Kasak — an AI &amp; Data Science professional who also finds joy in turning
              complex ideas into stories worth reading. From my published book{' '}
              <em className="text-white not-italic font-semibold">
                Hello AI: A Friendly Introduction to Machine Learning
              </em>{' '}
              (Eliva Press) to my upcoming manuscript{' '}
              <em className="text-white not-italic font-semibold">
                Make the Data Talk: The Art of Turning Numbers into Meaning
              </em>
              , I write ideas into pages, one chapter at a time.
            </p>

            <div data-author-reveal className="pt-1 flex flex-wrap items-center gap-3.5">
              <Link
                to="/author"
                className="inline-flex items-center gap-2 rounded-full bg-[#F0F1EF] text-[#16181A] px-7 py-3.5 text-[14.5px] font-bold hover:bg-white transition-colors min-h-[46px] whitespace-nowrap"
              >
                <span>Open Author’s Space</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://www.amazon.in/dp/9999331718"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-[#47685A] text-[#F0F1EF] px-7 py-3.5 text-[14.5px] font-semibold hover:bg-[#1E362C] transition-colors min-h-[46px] whitespace-nowrap"
              >
                Find Hello AI on Amazon
              </a>
            </div>
          </div>
        </div>

        {/* Three research paper cards */}
        <div className="mt-16 sm:mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          {PAPERS.map((paper) => (
            <div key={paper.title} data-paper-card className="h-full">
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
