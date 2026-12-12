import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import MagneticButton from './MagneticButton';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const email = 'arorakasak2005@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 px-5 sm:px-10 overflow-hidden"
    >
      {/* Dramatic Atmospheric Horizon Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[420px] w-[780px] rounded-full bg-gradient-to-t from-[#8B5CF6]/22 via-[#7DD3FC]/10 to-transparent blur-[130px]"
      />

      <div className="mx-auto max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 mb-16"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#C4B5FD]">
            07 // Closing Transmission — Contact
          </span>
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#7DD3FC]">
            <span className="h-2 w-2 rounded-full bg-[#22D3EE]" />
            Open to Data Science, Analytics &amp; AI Collaborations
          </span>
        </motion.div>

        {/* Oversized Cinematic Finale Headline */}
        <div className="max-w-5xl space-y-8">
          <motion.h2
            id="contact-heading"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-bold tracking-[-0.04em] text-white leading-[0.98]"
            style={{ fontSize: 'clamp(2.5rem, 6.5vw, 5.5rem)' }}
          >
            Let&apos;s turn messy data
            <br />
            into{' '}
            <span className="bg-gradient-to-r from-[#C4B5FD] via-[#8B5CF6] to-[#7DD3FC] bg-clip-text text-transparent">
              audit-ready insight.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="max-w-2xl text-base sm:text-lg text-[#A1A7BD] leading-[1.75] font-light"
          >
            Whether you&apos;re hiring for Data Science, Analytics, or Remote Audit engineering, or looking to collaborate on Machine Learning research, speaking, and publications — my inbox is always open.
          </motion.p>

          {/* Magnetic Primary Email & Copy Controls */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.18 }}
            className="pt-4 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href={`mailto:${email}`}
              className="group inline-flex items-center gap-3 rounded-full bg-[#8B5CF6] hover:bg-[#7C3AED] px-7 py-4 font-mono text-xs sm:text-sm tracking-[0.06em] text-white font-semibold shadow-[0_0_50px_-10px_rgba(139,92,246,0.85)] transition-all duration-300"
            >
              <Mail className="w-4 h-4" />
              <span>{email}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] hover:border-[#7DD3FC]/60 backdrop-blur-md px-6 py-4 font-mono text-xs uppercase tracking-[0.16em] text-white transition-all duration-300"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#22D3EE]" />
                  <span className="text-[#22D3EE]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#C4B5FD]" />
                  <span>Copy Email</span>
                </>
              )}
            </MagneticButton>
          </motion.div>
        </div>

        {/* Minimal Editorial Social & Resource Links */}
        <div className="mt-20 border-t border-white/10 pt-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-6 sm:gap-8">
            {[
              {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/kasak-batra/',
                icon: <Linkedin className="w-3.5 h-3.5 text-[#7DD3FC]" />,
              },
              {
                label: 'GitHub',
                href: 'https://github.com/KASAKBATRA',
                icon: <Github className="w-3.5 h-3.5 text-[#C4B5FD]" />,
              },
              {
                label: 'Hello AI Book',
                href: 'https://www.amazon.in/dp/9999331718',
                icon: <BookOpen className="w-3.5 h-3.5 text-[#C4B5FD]" />,
              },
              {
                label: 'Resume PDF',
                href: '/Kasak_Resume.pdf',
                icon: <FileText className="w-3.5 h-3.5 text-[#22D3EE]" />,
              },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#A1A7BD] hover:text-white transition-colors"
              >
                {link.icon}
                <span>{link.label}</span>
                <ArrowUpRight className="w-3 h-3 opacity-60" />
              </a>
            ))}
          </div>

          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6C728B]">
            Prepared by Kasak Batra · 2026 · New Delhi, India
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;