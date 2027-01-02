import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { cancelForcedScroll, forcedScrollToId } from '../utils/smoothScroll';

const navLinks = [
  { label: 'Home', path: '#home' },
  { label: 'About', path: '#about' },
  { label: 'Skills', path: '#skills' },
  { label: 'Projects', path: '#projects' },
  { label: 'Contact', path: '#contact' },
];

const NavBar = ({ isVisible = true, introReady = true }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isForcedScrollingRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      if (location.pathname !== '/' || isForcedScrollingRef.current) return;
      const sections = navLinks.map((link) => link.path.substring(1));

      const currentSection = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top >= -150 && rect.top <= window.innerHeight / 2;
        }
        return false;
      });

      if (currentSection) {
        setActiveSection(currentSection);
      } else if (window.scrollY < 100) {
        setActiveSection('home');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelForcedScroll();
    };
  }, [location.pathname]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleClick = (e, path) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const id = path.substring(1);

    const runForcedScroll = () => {
      setActiveSection(id);
      isForcedScrollingRef.current = true;
      const navbarOffset = window.innerWidth >= 640 ? 84 : 76;
      forcedScrollToId(id, {
        offset: navbarOffset,
        onComplete: () => {
          isForcedScrollingRef.current = false;
        },
      });
    };

    if (location.pathname !== '/') {
      navigate('/');
      requestAnimationFrame(() => {
        setTimeout(runForcedScroll, 120);
      });
      return;
    }

    runForcedScroll();
  };

  const getIsActive = (path) => {
    const id = path.substring(1);
    const routeSection = location.pathname.replace('/', '');
    return location.pathname === '/'
      ? activeSection === id
      : routeSection === id;
  };

  return (
    <motion.header
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -14 }}
      animate={{
        opacity: isVisible && introReady ? 1 : 0,
        y: isVisible && introReady ? 0 : -14,
      }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 h-[76px] sm:h-[84px] transition-colors duration-300 ${
        isScrolled
          ? 'bg-[#F5F5F3]/85 backdrop-blur-md border-b border-[#D8D8D5]/80'
          : 'bg-[#F5F5F3]/50 backdrop-blur-[2px] border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-14">
        {/* Logo & Branding */}
        <a
          href="#home"
          onClick={(e) => handleClick(e, '#home')}
          className="group flex shrink-0 items-center gap-3 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F04432] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F5F3] rounded-[8px]"
          aria-label="Dharshini B Home"
        >
          <motion.span
            whileHover={shouldReduceMotion ? undefined : { rotate: -6, scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 400, damping: 22 }}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-[8px] bg-[#111111] font-display text-[15px] font-bold tracking-tight text-[#FFFFFF]"
          >
            DB
            <span
              aria-hidden="true"
              className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#F04432] ring-2 ring-[#F5F5F3]"
            />
          </motion.span>
          <span className="font-display text-[15px] font-semibold tracking-tight text-[#111111] transition-colors duration-200 group-hover:text-[#F04432]">
            Dharshini B
          </span>
        </a>

        {/* Centered Floating Capsule Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-0.5 lg:gap-1 rounded-full border border-[#D8D8D5] bg-[#FFFFFF] p-1.5 shadow-[0_6px_20px_-12px_rgba(17,17,17,0.16)]"
        >
          {navLinks.map((link) => {
            const isActive = getIsActive(link.path);

            return (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleClick(e, link.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 lg:px-4 text-[13px] font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F04432] ${
                  isActive
                    ? 'text-[#FFFFFF]'
                    : 'text-[#666666] hover:text-[#111111]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-capsule"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 34 }
                    }
                    className="absolute inset-0 rounded-full bg-[#111111]"
                    aria-hidden="true"
                  />
                )}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="relative z-10 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F04432]"
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2.5">
          <motion.a
            href="#contact"
            onClick={(e) => handleClick(e, '#contact')}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            className="group hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#F04432] px-4 py-2 text-[13px] font-semibold text-[#FFFFFF] transition-colors duration-200 hover:bg-[#111111] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F04432] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F5F3]"
          >
            <span className="whitespace-nowrap">Let&apos;s Talk</span>
            <ArrowUpRight
              size={15}
              strokeWidth={2.2}
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </motion.a>

          {/* Animated Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#D8D8D5] bg-[#FFFFFF] text-[#111111] transition-colors duration-200 hover:border-[#111111] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F04432] md:hidden cursor-pointer"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            <span className="sr-only">Toggle navigation menu</span>
            <span className="flex h-3.5 w-4 flex-col justify-between" aria-hidden="true">
              <motion.span
                animate={
                  mobileMenuOpen
                    ? { rotate: 45, y: 6 }
                    : { rotate: 0, y: 0 }
                }
                transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                className="block h-[1.8px] w-full origin-center rounded-full bg-[#111111]"
              />
              <motion.span
                animate={mobileMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.15 }}
                className="block h-[1.8px] w-full rounded-full bg-[#111111]"
              />
              <motion.span
                animate={
                  mobileMenuOpen
                    ? { rotate: -45, y: -6 }
                    : { rotate: 0, y: 0 }
                }
                transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                className="block h-[1.8px] w-full origin-center rounded-full bg-[#111111]"
              />
            </span>
          </button>
        </div>
      </div>

      {/* Clean Mobile Navigation Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mx-5 mt-1 rounded-[12px] border border-[#D8D8D5] bg-[#FFFFFF] p-3 shadow-[0_14px_34px_-16px_rgba(17,17,17,0.2)] sm:mx-8 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = getIsActive(link.path);

                return (
                  <a
                    key={link.path}
                    href={link.path}
                    onClick={(e) => handleClick(e, link.path)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between rounded-[8px] px-3.5 py-2.5 font-display text-sm font-semibold transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#111111] text-[#FFFFFF]'
                        : 'text-[#111111] hover:bg-[#F5F5F3] hover:text-[#F04432]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#F04432]"
                        />
                      )}
                      {link.label}
                    </span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="text-[11px] font-medium text-[#FFFFFF]/70"
                      >
                        Current
                      </span>
                    )}
                  </a>
                );
              })}

              <a
                href="#contact"
                onClick={(e) => handleClick(e, '#contact')}
                className="group mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F04432] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors duration-200 hover:bg-[#111111]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight
                  size={15}
                  strokeWidth={2.2}
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default NavBar;
