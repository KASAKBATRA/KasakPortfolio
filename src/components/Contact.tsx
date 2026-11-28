import React from 'react';
import { ArrowUpRight, ArrowUp } from 'lucide-react';

const Contact: React.FC = () => {
  const email = 'arorakasak2005@gmail.com';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-28 bg-[var(--bg-canvas)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Number */}
        <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#E4472B] font-semibold mb-4">
          06 — CONTACT
        </div>

        {/* Large "Let's talk data." Display Serif Heading */}
        <h2
          id="contact-heading"
          className="font-serif font-normal text-[var(--text-primary)] tracking-[-0.03em] leading-[0.95]"
          style={{
            fontSize: 'clamp(3.25rem, 8vw, 6.75rem)',
          }}
        >
          Let&apos;s talk data<span className="text-[#E4472B]">.</span>
        </h2>

        <p className="text-[18px] leading-[1.62] text-[var(--text-secondary)] max-w-[60ch] mt-5">
          Available for conversations on public-sector data analytics, remote audit engineering, machine learning research, and technical authorship.
        </p>

        {/* Big Email Link with Smooth Underline Animation */}
        <div className="mt-10 pb-14 border-b border-[var(--border-hairline)]">
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8A8577] mb-2">
            DIRECT CORRESPONDENCE
          </div>
          <a
            href={`mailto:${email}?subject=Inquiry%20from%20Portfolio`}
            className="editorial-underline font-serif text-2xl sm:text-4xl lg:text-5xl text-[var(--text-primary)] hover:text-[#E4472B] transition-colors tracking-tight break-all"
          >
            {email}
          </a>
        </div>

        {/* Bottom Editorial Colophon & External Links */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted-readable)]">
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://www.linkedin.com/in/kasak-batra/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--text-primary)] hover:text-[#E4472B] transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={13} />
            </a>

            <a
              href="https://github.com/KASAKBATRA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--text-primary)] hover:text-[#E4472B] transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight size={13} />
            </a>

            <a
              href="/Kasak_Resume.pdf"
              download="Kasak_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--text-primary)] hover:text-[#E4472B] transition-colors"
            >
              <span>Curriculum Vitae (PDF)</span>
              <ArrowUpRight size={13} />
            </a>
          </div>

          <div className="flex items-center gap-6">
            <span>© {new Date().getFullYear()} KASAK · NEW DELHI</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-[var(--text-primary)] hover:text-[#E4472B] transition-colors"
            >
              <span>TOP</span>
              <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;