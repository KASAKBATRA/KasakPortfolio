import React from 'react';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Research from '../components/Research';
import Skills from '../components/Skills';
import Education from '../components/Education';
import Contact from '../components/Contact';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen text-[#121316]">
      {/* 1. Tactile Framer-Style Hero with Inline Pills & Interactive 3D Polaroid / Deck Fan */}
      <Hero />

      {/* 2. Featured Case Studies with Interactive 3D Book/Slide Deck Mode & Visual Mockups */}
      <Projects />

      {/* 3. Experience Chronicle (CAG Young Professional, DICS Faculty, CAG Intern) */}
      <Experience />

      {/* 4. Published Book ("Hello AI" 3D Hardcover) & Peer-Reviewed Research */}
      <Research />

      {/* 5. Craft & Technical Stack Bento Matrix */}
      <Skills />

      {/* 6. Academic Pedigree & National Qualifications (94.5% B.Tech, GATE 2026, UGC NET) */}
      <Education />

      {/* 7. Warm Interactive Footer with One-Click Copy Email */}
      <Contact />
    </div>
  );
};

export default HomePage;
