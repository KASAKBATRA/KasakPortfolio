import React, { Suspense, lazy } from 'react';
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import About from '../components/About';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Research from '../components/Research';
import Education from '../components/Education';
import Contact from '../components/Contact';

const DigitalUniverseCanvas = lazy(
  () => import('../components/ThreeCanvas/DigitalUniverseCanvas')
);

const HomePage: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#080910] text-[#F3F4F8] overflow-x-hidden">
      {/* Lazy-loaded 3D Interactive WebGL Digital Universe */}
      <Suspense
        fallback={
          <div
            aria-hidden="true"
            className="fixed inset-0 -z-10 bg-[#080910]"
          />
        }
      >
        <DigitalUniverseCanvas />
      </Suspense>

      {/* Subtle Film Grain Overlay */}
      <div className="cosmic-grain" aria-hidden="true" />

      {/* Minimal Floating Intelligent Navigation */}
      <Navigation />

      {/* Continuous Scroll Journey */}
      <div className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Research />
        <Education />
        <Contact />
      </div>
    </div>
  );
};

export default HomePage;
