import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import MagneticButton from '../components/MagneticButton';

const CampusHirePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#080910] text-[#F3F4F8] py-20 px-5 sm:px-10">
      <div className="max-w-5xl mx-auto space-y-10">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#7DD3FC] hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </Link>

        <header className="space-y-4 border-b border-white/10 pb-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C4B5FD]">
            Case Study // Placement Telemetry System
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
            CampusHire Analytics — Smart Placement Management System
          </h1>
          <p className="text-base sm:text-lg text-[#A1A7BD] leading-relaxed max-w-3xl font-light">
            AI-enabled placement management platform that streamlines student, recruiter, and T&amp;P interactions with verification-first workflows and analytics.
          </p>
        </header>

        <div className="glass-panel rounded-3xl p-4 overflow-hidden">
          <img
            src="/campushire-hero.png"
            alt="CampusHire Analytics Hero Dashboard"
            className="w-full h-auto object-contain rounded-2xl"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="glass-panel rounded-2xl p-7 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#C4B5FD]">
              01 // Problem
            </h2>
            <p className="text-sm sm:text-base text-[#D7DBE8] leading-relaxed font-light">
              College placement processes often rely on manual verification, repeated document uploads, opaque application status, and slow communication between students, companies and T&amp;P cells. These problems cause delays and missed opportunities.
            </p>
          </section>

          <section className="glass-panel rounded-2xl p-7 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#7DD3FC]">
              02 // Solution
            </h2>
            <p className="text-sm sm:text-base text-[#D7DBE8] leading-relaxed font-light">
              CampusHire Analytics provides a role-based, verified ecosystem where T&amp;P officers authenticate accounts, issue unique login codes, and both students and recruiters access verified profiles and real-time analytics. The system reduces manual workload, prevents fake accounts, and increases placement transparency.
            </p>
          </section>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="space-y-4 border-t border-white/10 pt-6">
            <h2 className="font-display text-2xl font-bold text-white">Key Features</h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-[#A1A7BD] font-light">
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#8B5CF6] shrink-0" />
                <span>Role-based registration &amp; profile management (students, companies, T&amp;P)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#8B5CF6] shrink-0" />
                <span>T&amp;P verification and unique login code issuance</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#8B5CF6] shrink-0" />
                <span>Application tracking, analytics dashboards, and verified applicant access</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#8B5CF6] shrink-0" />
                <span>Secure data storage and audit-friendly workflows</span>
              </li>
            </ul>
          </section>

          <section className="space-y-6 border-t border-white/10 pt-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">Tech Stack</h2>
              <p className="text-sm sm:text-base text-[#A1A7BD] mt-2 font-light">
                Frontend: HTML/CSS/JavaScript (React-ready); Backend: PHP; Database: MySQL; Tools: EmailJS, Appwrite (optional)
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-white">Achievements</h2>
              <p className="text-sm sm:text-base text-[#A1A7BD] mt-2 font-light">
                Deployed demo for college placement cells; reduced verification workload by ~70%; showcased at academic exhibitions.
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-white">Future Scope</h2>
              <p className="text-sm sm:text-base text-[#A1A7BD] mt-2 font-light">
                AI resume screening, placement prediction models, real-time recruiter-student chat, and enhanced BI dashboards.
              </p>
            </div>
          </section>
        </div>

        <div className="pt-2">
          <MagneticButton
            href="https://github.com/KASAKBATRA/CampusHire_Analytics"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#8B5CF6] hover:bg-[#7C3AED] px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-white font-semibold"
          >
            <Github className="w-4 h-4" />
            <span>View Source on GitHub</span>
            <ArrowUpRight className="w-4 h-4" />
          </MagneticButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {[
            { src: '/campushire-student-profile.png', alt: 'Student profile interface' },
            { src: '/campushire-company-post.png', alt: 'Company posting workflow' },
            { src: '/campushire-verification.png', alt: 'Verification panel' },
            { src: '/campushire-analytics.png', alt: 'Analytics dashboard chart' },
          ].map((shot) => (
            <div key={shot.src} className="glass-panel rounded-2xl p-3 overflow-hidden">
              <img
                src={shot.src}
                alt={shot.alt}
                loading="lazy"
                className="w-full h-auto object-contain rounded-xl"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CampusHirePage;
