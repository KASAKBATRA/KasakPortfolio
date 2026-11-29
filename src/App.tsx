import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AskKasakDrawer from './components/AskKasakDrawer';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-[#F5F5F7] text-[#1E1E1E] selection:bg-[#0D99FF] selection:text-white">
          <main id="main-content" className="focus:outline-none">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/experience" element={<Navigate to="/#experience" replace />} />
              <Route path="/projects" element={<Navigate to="/#projects" replace />} />
              <Route path="/writing" element={<Navigate to="/#publications" replace />} />
              <Route path="/research" element={<Navigate to="/#publications" replace />} />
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