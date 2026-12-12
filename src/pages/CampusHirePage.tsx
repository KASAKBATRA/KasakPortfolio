import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

const CampusHirePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F0F1EF] text-[#16181A]">
      <header className="bg-[#14261F] text-[#F0F1EF] py-14 sm:py-20">
        <div className="max-w-[1040px] mx-auto px-6 sm:px-10 space-y-6">
          <Link
            to="/#work"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#DCE1DD] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Selected work</span>
          </Link>

          <p className="text-[13.5px] font-medium text-[#B8C4BE]">03 · Full stack</p>
          <h1 className="font-display font-extrabold text-[40px] sm:text-[56px] leading-[1] tracking-[-0.04em] text-white">
            CampusHire Analytics
          </h1>
          <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[#DCE1DD] max-w-[700px]">
            A placement management system that checks candidates automatically, so eligibility is
            verified from the database instead of by hand.
          </p>

          <div className="pt-2">
            <a
              href="https://github.com/KASAKBATRA/CampusHire_Analytics"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#F0F1EF] text-[#16181A] px-6 py-3 text-[14px] font-bold hover:bg-white transition-colors"
            >
              <span>View code on GitHub</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </header>

      <div className="max-w-[1040px] mx-auto px-6 sm:px-10 py-14 sm:py-20 space-y-12">
        <div className="rounded-[24px] bg-white p-4 sm:p-6">
          <img
            src="/campushire-hero.png"
            alt="CampusHire Analytics Hero Dashboard"
            className="w-full h-auto object-contain rounded-[16px]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="rounded-[20px] bg-white p-7 sm:p-8 space-y-3">
            <p className="text-[13px] font-medium text-[#6C7175]">01 · Problem</p>
            <h2 className="font-display font-extrabold text-[24px] tracking-[-0.02em] text-[#16181A]">
              Manual verification bottlenecks
            </h2>
            <p className="text-[15px] leading-[1.65] text-[#45494C]">
              College placement processes often rely on manual verification, repeated document
              uploads, opaque application status, and slow communication between students,
              companies and T&amp;P cells.
            </p>
          </section>

          <section className="rounded-[20px] bg-white p-7 sm:p-8 space-y-3">
            <p className="text-[13px] font-medium text-[#6C7175]">02 · Solution</p>
            <h2 className="font-display font-extrabold text-[24px] tracking-[-0.02em] text-[#16181A]">
              Database-driven eligibility verification
            </h2>
            <p className="text-[15px] leading-[1.65] text-[#45494C]">
              CampusHire Analytics provides a role-based ecosystem where T&amp;P officers
              authenticate accounts, issue unique login codes, and both students and recruiters
              access verified profiles and real-time analytics.
            </p>
          </section>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="rounded-[20px] bg-white p-7 sm:p-8 space-y-4">
            <h2 className="font-display font-extrabold text-[22px] tracking-[-0.02em] text-[#16181A]">
              Key Features
            </h2>
            <ul className="space-y-2.5 text-[15px] leading-[1.6] text-[#45494C]">
              <li>Role-based registration and profile management (students, companies, T&amp;P)</li>
              <li>T&amp;P verification and unique login code issuance</li>
              <li>Application tracking, analytics dashboards, and verified applicant access</li>
              <li>SQL-backed eligibility checks and responsive frontend</li>
            </ul>
          </section>

          <section className="rounded-[20px] bg-white p-7 sm:p-8 space-y-5">
            <div>
              <h2 className="font-display font-extrabold text-[22px] tracking-[-0.02em] text-[#16181A]">
                Tech Stack
              </h2>
              <p className="mt-2 text-[15px] leading-[1.6] text-[#45494C]">
                HTML · CSS · JavaScript · PHP · SQL (MySQL)
              </p>
            </div>
            <div>
              <h2 className="font-display font-extrabold text-[22px] tracking-[-0.02em] text-[#16181A]">
                What I did
              </h2>
              <p className="mt-2 text-[15px] leading-[1.6] text-[#45494C]">
                Built the SQL back end, eligibility verification queries, and responsive interface.
              </p>
            </div>
          </section>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { src: '/campushire-student-profile.png', alt: 'Student profile interface' },
            { src: '/campushire-company-post.png', alt: 'Company posting workflow' },
            { src: '/campushire-verification.png', alt: 'Verification panel' },
            { src: '/campushire-analytics.png', alt: 'Analytics dashboard chart' },
          ].map((shot) => (
            <div key={shot.src} className="rounded-[20px] bg-white p-4 overflow-hidden">
              <img
                src={shot.src}
                alt={shot.alt}
                loading="lazy"
                className="w-full h-auto object-contain rounded-[14px]"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CampusHirePage;
