import { useCallback, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import About from './pages/About';
import OpeningCurtain from './components/OpeningCurtain';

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
        </Route>
      </Routes>
    </>
  );
}

export default App;
