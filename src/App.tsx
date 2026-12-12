import { useState, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CampusHirePage from './pages/CampusHirePage';
import AskKasakDrawer from './components/AskKasakDrawer';
import CustomCursor from './components/CustomCursor';
import IntroLoader from './components/IntroLoader';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  const [, setIntroDone] = useState(false);
  const handleIntroComplete = useCallback(() => setIntroDone(true), []);

  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-[#080910] text-[#F3F4F8] selection:bg-[#8B5CF6]/40 selection:text-white">
          <IntroLoader onComplete={handleIntroComplete} />
          <CustomCursor />

          <main id="main-content" className="focus:outline-none">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/campushire" element={<CampusHirePage />} />
              <Route path="/about" element={<Navigate to="/#about" replace />} />
              <Route path="/experience" element={<Navigate to="/#experience" replace />} />
              <Route path="/projects" element={<Navigate to="/#projects" replace />} />
              <Route path="/writing" element={<Navigate to="/#publications" replace />} />
              <Route path="/research" element={<Navigate to="/#publications" replace />} />
              <Route path="/publications" element={<Navigate to="/#publications" replace />} />
              <Route path="/skills" element={<Navigate to="/#skills" replace />} />
              <Route path="/education" element={<Navigate to="/#achievements" replace />} />
              <Route path="/achievements" element={<Navigate to="/#achievements" replace />} />
              <Route path="/contact" element={<Navigate to="/#contact" replace />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <AskKasakDrawer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;