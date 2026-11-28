import React from 'react';
import AuditUniverseCanvas from '../components/ThreeCanvas/AuditUniverseCanvas';
import Hero from '../components/Hero';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Research from '../components/Research';
import Skills from '../components/Skills';
import Education from '../components/Education';
import Contact from '../components/Contact';

const HomePage: React.FC = () => {
  return (
    <div className="relative min-h-screen">
      {/* Fixed Full-Screen 3D WebGL Narrative Canvas */}
      <AuditUniverseCanvas />

      {/* Real Semantic HTML Content Overlaid on the 3D Canvas with Generous Spatial Breathing Room */}
      <div className="relative z-10">
        {/* Stage 00: Hero Manifesto & Key Benchmarks Ribbon */}
        <Hero />

        {/* Stage 01: Experience & Remote Audit Ledger */}
        <Experience />

        {/* Stage 02: Asymmetric 3D Floating Project Exhibitions */}
        <Projects />

        {/* Stage 03A: Research Index Cards & 3D Interactive Page-Turning Book */}
        <Research />

        {/* Stage 03B: Interactive Orbital Skill Constellation */}
        <Skills />

        {/* Stage 04A: Academic Distinction, Certificates Ledger & Community Filmstrip */}
        <Education />

        {/* Stage 04B: Resolved Audit-Ready Horizon & Direct Contact */}
        <Contact />
      </div>
    </div>
  );
};

export default HomePage;
