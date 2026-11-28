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
      aria-labelledby="aud-06-heading"
      className="py-16 sm:py-24 bg-[#F4F1EA]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Section Reference Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 mb-10 border-b-2 border-[#111827]">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#7A1F2B] font-bold">
              REF // AUD-06
            </div>
            <h2
              id="aud-06-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-[-0.03em] uppercase mt-1"
            >
              AUD-06 Contact
            </h2>
          </div>
          <div className="font-mono text-xs uppercase tracking-[0.12em] text-[#374151]">
            DIRECT DISPATCH &amp; SIGN-OFF
          </div>
        </div>

        {/* Contact Working Paper Box */}
        <div className="border-2 border-[#111827] bg-[#F4F1EA] p-6 sm:p-10 mb-12">
          <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#7A1F2B] font-bold mb-2">
            OFFICIAL INQUIRY CHANNEL
          </div>
          <p className="font-sans text-[17px] leading-[1.6] text-[#1F2937] max-w-[62ch] mb-6">
            For inquiries regarding data analytics, remote audit pipelines, machine learning research, or academic collaborations:
          </p>

          <a
            href={`mailto:${email}?subject=Audit%20Ledger%20Portfolio%20Inquiry`}
            className="inline-block font-mono text-lg sm:text-2xl md:text-3xl font-bold text-[#7A1F2B] border-b-2 border-[#7A1F2B] hover:bg-[#F2E205] hover:text-[#111827] px-1 py-0.5 transition-colors break-all"
          >
            {email}
          </a>

          <div className="pt-8 mt-8 border-t border-[#C7C1B4] flex flex-wrap items-center gap-6 font-mono text-xs uppercase tracking-[0.12em]">
            <a
              href="https://www.linkedin.com/in/kasak-batra/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#111827] hover:text-[#7A1F2B] font-bold"
            >
              <span>LINKEDIN</span>
              <ArrowUpRight size={13} />
            </a>
            <a
              href="https://github.com/KASAKBATRA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#111827] hover:text-[#7A1F2B] font-bold"
            >
              <span>GITHUB</span>
              <ArrowUpRight size={13} />
            </a>
            <a
              href="/Kasak_Resume.pdf"
              download="Kasak_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#111827] hover:text-[#7A1F2B] font-bold"
            >
              <span>CURRICULUM VITAE (PDF)</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        {/* Official Audit Report Sign-Off Footer */}
        <div className="pt-6 border-t-2 border-[#111827] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.12em] text-[#111827]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-bold">Prepared by Kasak, 2026</span>
            <span className="text-[#7A1F2B]">/</span>
            <a
              href={`mailto:${email}`}
              className="text-[#7A1F2B] font-semibold hover:bg-[#F2E205] hover:text-[#111827] px-1"
            >
              {email}
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 font-bold text-[#111827] hover:text-[#7A1F2B]"
          >
            <span>RETURN TO TOP</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Contact;