import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Contact: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !footerRef.current) return;

    const ctx = gsap.context(() => {
      const items = footerRef.current?.querySelectorAll('[data-contact-reveal]');
      if (items && items.length) {
        gsap.from(items, {
          y: 14,
          opacity: 0,
          duration: 0.55,
          stagger: 0.07,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            once: true,
          },
        });
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="bg-[#F0F1EF] text-[#16181A] py-24 sm:py-32"
    >
      <div className="max-w-[960px] mx-auto px-6 sm:px-10 text-center">
        <p
          data-contact-reveal
          className="font-mono text-[12px] font-medium tracking-[0.14em] uppercase text-[#56615C]"
        >
          Get in Touch
        </p>

        <h2
          data-contact-reveal
          className="mt-3 font-display font-extrabold text-[52px] sm:text-[72px] lg:text-[84px] leading-[0.98] tracking-[-0.045em] text-[#14261F]"
        >
          Say hello.
        </h2>

        <p
          data-contact-reveal
          className="mt-5 text-[15.5px] sm:text-[17px] leading-[1.65] text-[#45494C] max-w-[500px] mx-auto"
        >
          Data analytics, machine learning, teaching, writing, or a web build—let’s talk about what
          you’re working on.
        </p>

        <div data-contact-reveal className="mt-9">
          <a
            href="mailto:arorakasak2005@gmail.com"
            className="inline-flex items-center gap-2.5 rounded-[14px] bg-[#14261F] text-[#F0F1EF] px-8 py-4 font-mono text-[15.5px] sm:text-[17px] font-medium hover:bg-[#1E382E] transition-colors min-h-[54px]"
          >
            <span>arorakasak2005@gmail.com</span>
            <ArrowUpRight className="w-4 h-4 text-[#5BD69C]" />
          </a>
        </div>

        <div
          data-contact-reveal
          className="mt-8 flex flex-wrap items-center justify-center gap-7 font-mono text-[13px] font-medium text-[#3C4440]"
        >
          <a
            href="https://www.linkedin.com/in/kasak-batra/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#14261F] transition-colors py-1"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/KASAKBATRA"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#14261F] transition-colors py-1"
          >
            GitHub
          </a>
          <a
            href="/Kasak_Resume.pdf"
            download="Kasak_Resume.pdf"
            className="hover:text-[#14261F] transition-colors py-1"
          >
            Resume.pdf
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Contact;