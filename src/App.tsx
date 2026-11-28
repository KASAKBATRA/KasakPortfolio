import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import AskKasakDrawer from './components/AskKasakDrawer';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] selection:bg-[#E8B33B] selection:text-[#141414] transition-colors duration-200">
          {/* Editorial Journal Top Masthead */}
          <Navigation />

          <main id="main-content" className="focus:outline-none editorial-fade">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/experience" element={<Navigate to="/#experience" replace />} />
              <Route path="/projects" element={<Navigate to="/#projects" replace />} />
              <Route path="/writing" element={<Navigate to="/#writing" replace />} />
              <Route path="/research" element={<Navigate to="/#writing" replace />} />
              <Route path="/skills" element={<Navigate to="/#skills" replace />} />
              <Route path="/education" element={<Navigate to="/#education" replace />} />
              <Route path="/contact" element={<Navigate to="/#contact" replace />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          {/* Grounded Portfolio Assistant */}
          <AskKasakDrawer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;