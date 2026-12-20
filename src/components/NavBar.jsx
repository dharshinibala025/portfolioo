import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

const navLinks = [
  { label: 'Home', path: '#home' },
  { label: 'About', path: '#about' },
  { label: 'Skills', path: '#skills' },
  { label: 'Projects', path: '#projects' },
  { label: 'Contact', path: '#contact' },
];

const NavBar = ({ isVisible = true, introReady = true }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (location.pathname !== '/') return;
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

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const handleClick = (e, path) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const id = path.substring(1);

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      setActiveSection(id);
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
      animate={{
        opacity: isVisible && introReady ? 1 : 0,
        y: isVisible && introReady ? 0 : -12,
      }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 h-[76px] sm:h-[84px] bg-[#F5F5F3]/95 backdrop-blur-sm border-b border-[#D8D8D5]/50 transition-colors duration-300"
    >
      <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-16">
        {/* Left: DB Monogram Box + Divider + Name */}
        <a
          href="#home"
          onClick={(e) => handleClick(e, '#home')}
          className="group flex items-center gap-3.5 select-none focus:outline-none"
          aria-label="Dharshini B Home"
        >
          <span className="inline-flex items-center justify-center rounded-[10px] border-[1.5px] border-[#111111] px-2.5 py-1 font-display text-[17px] font-bold tracking-tight text-[#111111] transition-colors duration-200 group-hover:bg-[#111111] group-hover:text-[#FFFFFF]">
            DB
          </span>
          <span className="h-5 w-[1px] bg-[#D8D8D5]" aria-hidden="true" />
          <span className="text-[14px] sm:text-[15px] font-medium text-[#111111] tracking-tight transition-colors duration-200 group-hover:text-[#F04432]">
            Dharshini B
          </span>
        </a>

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10 text-[13px] font-medium">
          {navLinks.map((link) => {
            const id = link.path.substring(1);
            const isActive =
              location.pathname === '/about'
                ? id === 'about'
                : activeSection === id;

            return (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleClick(e, link.path)}
                className={`relative py-1 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#111111]'
                    : 'text-[#777777] hover:text-[#111111]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-line"
                    className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-[#F04432]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Let's talk button + Mobile Menu */}
        <div className="flex items-center gap-3">
          <motion.a
            href="#contact"
            onClick={(e) => handleClick(e, '#contact')}
            whileHover={shouldReduceMotion ? undefined : { y: -1 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            className="hidden sm:inline-flex items-center justify-center rounded-[8px] border border-[#111111] px-5 py-2 text-[13px] font-medium text-[#111111] bg-transparent hover:bg-[#111111] hover:text-[#FFFFFF] transition-colors duration-200"
          >
            Let&apos;s talk
          </motion.a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-[#111111] hover:text-[#F04432] transition-colors focus:outline-none md:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-[#F5F5F3] border-b border-[#D8D8D5] px-6 py-5 overflow-hidden md:hidden"
          >
            <div className="flex flex-col gap-3.5">
              {navLinks.map((link) => (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => handleClick(e, link.path)}
                  className="text-sm font-medium text-[#111111] hover:text-[#F04432] py-1 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => handleClick(e, '#contact')}
                className="mt-2 inline-flex items-center justify-center rounded-[8px] border border-[#111111] px-5 py-2.5 text-sm font-medium text-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF] transition-colors"
              >
                Let&apos;s talk
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default NavBar;
