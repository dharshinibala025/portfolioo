import { useCallback, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Skills from './pages/Skills';
import Certificates from './pages/Certificates';
import Contact from './pages/Contact';
import OpeningCurtain from './components/OpeningCurtain';

const PageShell = ({ children }) => (
  <div className="section-shell py-12 lg:py-16">{children}</div>
);

function App() {
  const [showOpeningCurtain, setShowOpeningCurtain] = useState(true);
  const [introReady, setIntroReady] = useState(false);

  const handleRevealStart = useCallback(() => {
    setIntroReady(true);
  }, []);

  const handleCurtainComplete = useCallback(() => {
    setIntroReady(true);
    setShowOpeningCurtain(false);
  }, []);

  return (
    <>
      {showOpeningCurtain && (
        <OpeningCurtain
          onRevealStart={handleRevealStart}
          onComplete={handleCurtainComplete}
        />
      )}

      <Routes>
        <Route element={<MainLayout introReady={introReady} />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<PageShell><Projects /></PageShell>} />
          <Route path="/skills" element={<PageShell><Skills /></PageShell>} />
          <Route path="/certificates" element={<PageShell><Certificates /></PageShell>} />
          <Route path="/contact" element={<PageShell><Contact /></PageShell>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
