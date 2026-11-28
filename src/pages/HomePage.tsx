import React from 'react';
import Hero from '../components/Hero';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Research from '../components/Research';
import Skills from '../components/Skills';
import Education from '../components/Education';
import Contact from '../components/Contact';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Asymmetric Editorial Hero with 3 Stat Boxes */}
      <Hero />

      {/* 01 — Experience: Vertical Timeline with Thin Rule & Tomato Red Dot Markers */}
      <Experience />

      {/* 02 — Projects: Editorial List with Featured First Project & Sliding Hover Arrow */}
      <Projects />

      {/* 03 — Writing / Publications: Mustard Featured Book Block + Clean Journal Table */}
      <Research />

      {/* 04 — Skills: Grid of Pill-Free Labels Separated by Thin Rules */}
      <Skills />

      {/* 05 — Education: B.Tech AI & Data Science + National Qualifications */}
      <Education />

      {/* 06 — Contact: "Let's talk data." with Big Animated Underline Email Link */}
      <Contact />
    </div>
  );
};

export default HomePage;
