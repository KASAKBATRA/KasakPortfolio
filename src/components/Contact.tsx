import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Contact: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !footerRef.current || !contentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        {
          transformPerspective: 1300,
          rotateX: 26,
          y: 52,
          scale: 0.94,
          transformOrigin: '50% 100%',
        },
        {
          transformPerspective: 1300,
          rotateX: 0,
          y: 0,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 95%',
            end: 'top 52%',
            scrub: 0.55,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="bg-[#14261F] text-[#F0F1EF] py-24 sm:py-32 perspective-stage overflow-hidden"
    >
      <div
        ref={contentRef}
        className="max-w-[960px] mx-auto px-6 sm:px-10 text-center scroll-3d-item"
      >
        <h2 className="font-display font-extrabold text-[52px] sm:text-[72px] lg:text-[84px] leading-[0.98] tracking-[-0.045em] text-white">
          Say hello.
        </h2>

        <p className="mt-5 text-[15.5px] sm:text-[17px] leading-[1.6] text-[#DCE1DD] max-w-[480px] mx-auto">
          Data, machine learning, teaching or a web project: tell me what you are working on.
        </p>

        <div className="mt-9">
          <a
            href="mailto:arorakasak2005@gmail.com"
            className="inline-flex items-center justify-center rounded-full bg-[#F0F1EF] text-[#16181A] px-9 py-4 text-[17px] sm:text-[19px] font-extrabold tracking-[-0.015em] hover:bg-white transition-colors min-h-[54px]"
          >
            arorakasak2005@gmail.com
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-7 text-[14.5px] font-medium text-[#DCE1DD]">
          <a
            href="https://www.linkedin.com/in/kasak-batra/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors py-1"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/KASAKBATRA"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors py-1"
          >
            GitHub
          </a>
          <a
            href="/Kasak_Resume.pdf"
            download="Kasak_Resume.pdf"
            className="hover:text-white transition-colors py-1"
          >
            Download résumé
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Contact;