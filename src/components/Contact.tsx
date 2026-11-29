import React from 'react';
import { ArrowUpRight, ArrowUp, Mail, Terminal } from 'lucide-react';

const Contact: React.FC = () => {
  const email = 'arorakasak2005@gmail.com';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" aria-labelledby="aud-06-heading" className="p-6 sm:p-10">
      {/* Section Reference Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 mb-8 border-b border-slate-200">
        <div>
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-indigo-600 font-bold flex items-center gap-2">
            <Terminal size={14} className="text-cyan-600" />
            <span>REF // AUD-06 · COMMAND DISPATCH</span>
          </div>
          <h2
            id="aud-06-heading"
            className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-[-0.03em] mt-1"
          >
            AUD-06 Contact
          </h2>
        </div>
        <div className="font-mono text-xs uppercase tracking-[0.12em] text-slate-500">
          DIRECT DISPATCH &amp; SIGN-OFF
        </div>
      </div>

      {/* 3D Dark Sapphire Command Terminal Contact Box */}
      <div className="tech-card-3d rounded-2xl bg-slate-900 text-white border border-indigo-500/40 p-6 sm:p-10 mb-10 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.5)]">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 font-mono text-xs uppercase tracking-[0.14em] text-cyan-300 font-bold mb-4">
          <Mail size={12} />
          <span>OFFICIAL INQUIRY CHANNEL // READY</span>
        </div>
        <p className="font-sans text-[17px] leading-[1.6] text-slate-300 max-w-[62ch] mb-6">
          For inquiries regarding data analytics, remote audit pipelines, machine learning research, or academic collaborations:
        </p>

        <a
          href={`mailto:${email}?subject=3D%20Tech%20Portfolio%20Inquiry`}
          className="inline-block font-mono text-lg sm:text-2xl md:text-3xl font-bold text-cyan-300 hover:text-white border-b-2 border-cyan-400 pb-1 transition-colors break-all"
        >
          {email}
        </a>

        <div className="pt-8 mt-8 border-t border-slate-800 flex flex-wrap items-center gap-5 font-mono text-xs uppercase tracking-[0.12em]">
          <a
            href="https://www.linkedin.com/in/kasak-batra/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-indigo-600 text-slate-100 font-bold transition-colors"
          >
            <span>LINKEDIN</span>
            <ArrowUpRight size={13} />
          </a>
          <a
            href="https://github.com/KASAKBATRA"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-indigo-600 text-slate-100 font-bold transition-colors"
          >
            <span>GITHUB</span>
            <ArrowUpRight size={13} />
          </a>
          <a
            href="/Kasak_Resume.pdf"
            download="Kasak_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/35 border border-cyan-400/40 text-cyan-300 font-bold transition-colors"
          >
            <span>CURRICULUM VITAE (PDF)</span>
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>

      {/* Official Sign-Off Footer */}
      <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.12em] text-slate-700">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-bold text-slate-900">Prepared by Kasak, 2026</span>
          <span className="text-indigo-600">/</span>
          <a
            href={`mailto:${email}`}
            className="text-indigo-600 font-semibold hover:underline"
          >
            {email}
          </a>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 font-bold text-indigo-700 transition-colors"
        >
          <span>FLIP TO SLIDE 01</span>
          <ArrowUp size={13} />
        </button>
      </div>
    </footer>
  );
};

export default Contact;