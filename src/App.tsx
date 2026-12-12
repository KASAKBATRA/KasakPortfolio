import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CampusHirePage from './pages/CampusHirePage';
import AuthorPage from './pages/AuthorPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#F0F1EF] text-[#16181A]">
        <main id="main-content" className="focus:outline-none">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/author" element={<AuthorPage />} />
            <Route path="/campushire" element={<CampusHirePage />} />
            <Route path="/about" element={<Navigate to="/#about" replace />} />
            <Route path="/work" element={<Navigate to="/#work" replace />} />
            <Route path="/projects" element={<Navigate to="/#work" replace />} />
            <Route path="/writing" element={<Navigate to="/#writing" replace />} />
            <Route path="/research" element={<Navigate to="/#writing" replace />} />
            <Route path="/publications" element={<Navigate to="/#writing" replace />} />
            <Route path="/journey" element={<Navigate to="/#journey" replace />} />
            <Route path="/experience" element={<Navigate to="/#journey" replace />} />
            <Route path="/education" element={<Navigate to="/#journey" replace />} />
            <Route path="/contact" element={<Navigate to="/#contact" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;