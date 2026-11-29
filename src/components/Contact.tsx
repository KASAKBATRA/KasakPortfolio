import React, { useState } from 'react';
import { ArrowUpRight, ArrowUp, Copy, Check, Mail, Sparkles } from 'lucide-react';

const Contact: React.FC = () => {
  const email = 'arorakasak2005@gmail.com';
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" aria-labelledby="contact-heading" className="pt-12 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Big Tactile Dark Footer Card (Wall of Portfolios Signature) */}
        <div className="rounded-[36px] bg-[#121316] text-white p-8 sm:p-14 shadow-2xl relative overflow-hidden">
          <div className="max-w-3xl space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 font-mono text-xs text-amber-300">
              <Sparkles size={13} className="text-[#FF5436]" />
              <span>06 // OPEN FOR DATA SCIENCE, AI &amp; ANALYTICS COLLABORATIONS</span>
            </div>

            <h2
              id="contact-heading"
              className="font-display text-3xl sm:text-6xl font-extrabold tracking-[-0.035em] leading-[1.05]"
            >
              Let&apos;s build something{' '}
              <span className="font-serif italic font-normal text-[#FF5436]">
                audit-ready &amp; intelligent.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-zinc-300 max-w-xl leading-relaxed">
              Whether it&apos;s data analytics, remote audit engineering, machine learning research, or speaking inquiries—drop an email anytime.
            </p>

            {/* Interactive Email + One-Click Copy Pill */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${email}?subject=Collaboration%20Inquiry%20via%20Kasak%20Portfolio`}
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full bg-[#FF5436] hover:bg-white text-white hover:text-[#121316] font-mono text-sm font-bold transition-all shadow-lg"
              >
                <Mail size={16} />
                <span>{email}</span>
                <ArrowUpRight size={16} />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-5 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-mono text-xs uppercase tracking-wider font-semibold transition-colors"
              >
                {copied ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
                <span>{copied ? 'Email Copied!' : 'Copy Email'}</span>
              </button>
            </div>

            {/* Social Links Strip */}
            <div className="pt-8 mt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <a
                  href="https://www.linkedin.com/in/kasak-batra/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-white/10 hover:bg-white hover:text-[#121316] transition-colors font-semibold inline-flex items-center gap-1"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={13} />
                </a>
                <a
                  href="https://github.com/KASAKBATRA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-white/10 hover:bg-white hover:text-[#121316] transition-colors font-semibold inline-flex items-center gap-1"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={13} />
                </a>
                <a
                  href="https://www.amazon.in/dp/9999331718"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-white/10 hover:bg-white hover:text-[#121316] transition-colors font-semibold inline-flex items-center gap-1"
                >
                  <span>Amazon Author</span>
                  <ArrowUpRight size={13} />
                </a>
                <a
                  href="/Kasak_Resume.pdf"
                  download="Kasak_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-white/10 hover:bg-white hover:text-[#121316] transition-colors font-semibold inline-flex items-center gap-1"
                >
                  <span>Resume PDF</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>

              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-[#FF5436] font-mono text-xs text-white transition-colors"
              >
                <span>Back to top</span>
                <ArrowUp size={13} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Attribution */}
        <div className="mt-6 px-2 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-xs text-[#71717A]">
          <span>Crafted by Kasak · 2026 · New Delhi, India</span>
          <span>Young Professional (Data Analytics) @ CAG of India</span>
        </div>
      </div>
    </footer>
  );
};

export default Contact;