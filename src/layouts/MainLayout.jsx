import { Outlet, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import AnimatedBackground from '../components/AnimatedBackground';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

const MainLayout = ({ introReady = true }) => {
  const location = useLocation();
  const [isNavVisible] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.body.style.overflow = 'unset';
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#F5F5F3] text-[#111111]">
      {/* Clean Background */}
      <AnimatedBackground />

      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Top Header Nav */}
        <NavBar isVisible={isNavVisible} introReady={introReady} />

        {/* Main Content Area */}
        <main className="flex-1 pb-16 pt-[76px] sm:pt-[84px]">
          <Outlet context={{ introReady }} />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default MainLayout;
