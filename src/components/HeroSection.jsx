import { motion, useReducedMotion } from 'framer-motion';
import { useOutletContext } from 'react-router-dom';
import profileCutout from '../assets/profile_bw_cutout.png';

// Crisp 8-arm coral asterisk matching the reference hero & ticker icons
const CoralAsterisk = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M16 2V30M2 16H30M6.1 6.1L25.9 25.9M25.9 6.1L6.1 25.9"
      stroke="#F04432"
      strokeWidth="3.2"
      strokeLinecap="square"
    />
  </svg>
);

// Small 4-point coral sparkle star near the portrait
const CoralSparkle = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="#F04432"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
  </svg>
);

// Hollow coral geometric burst outline positioned behind the portrait
const CoralGeometricBurst = ({ className = '' }) => (
  <svg
    viewBox="0 0 420 420"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="
        M 186 20 H 234 V 142 L 320 56 L 354 90 L 268 176 H 394 V 224 H 268 L 354 310 L 320 344 L 234 258 V 384 H 186 V 258 L 100 344 L 66 310 L 152 224 H 26 V 176 H 152 L 66 90 L 100 56 L 186 142 Z
      "
      stroke="#F04432"
      strokeWidth="4.5"
      strokeLinejoin="miter"
    />
  </svg>
);

// 3x4 coral dot grid for top-left & bottom-right corner decorations
const CoralDotMatrix = ({ className = '' }) => (
  <div className={`grid grid-cols-3 gap-[7px] pointer-events-none ${className}`} aria-hidden="true">
    {Array.from({ length: 12 }).map((_, i) => (
      <span key={i} className="w-[3.5px] h-[3.5px] rounded-full bg-[#F04432]" />
    ))}
  </div>
);

const tickerItems = [
  'UI/UX DESIGN',
  'BRANDING',
  'DEVELOPMENT',
  'STRATEGY',
  'PRODUCT DESIGN',
  'MOTION GRAPHIC',
  'ART DIRECTION',
];

const HeroSection = () => {
  const shouldReduceMotion = useReducedMotion();
  const outletCtx = useOutletContext() || {};
  const introReady = outletCtx.introReady ?? true;

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const textEase = [0.22, 1, 0.36, 1];

  return (
    <div className="relative w-full bg-[#F5F5F3] text-[#111111] min-h-[calc(100vh-76px)] sm:min-h-[calc(100vh-84px)] flex flex-col justify-between overflow-hidden select-none">
      {/* Top-Left 3x4 Coral Dot Decoration */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: introReady ? 1 : 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="absolute top-8 sm:top-10 left-3 sm:left-5 z-10 pointer-events-none"
      >
        <CoralDotMatrix />
      </motion.div>

      {/* Bottom-Right 3x4 Coral Dot Decoration */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: introReady ? 1 : 0 }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="absolute bottom-3 sm:bottom-5 right-3 sm:right-5 z-30 pointer-events-none"
      >
        <CoralDotMatrix />
      </motion.div>

      {/* Main Two-Column Hero Content */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-8 sm:px-14 lg:px-20 pt-4 sm:pt-6 lg:pt-8 pb-2 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Left Column: Coral Eyebrow, Staggered Bold Uppercase Heading, Tagline, CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Coral dot + horizontal grey line */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
            animate={introReady ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
            transition={{ duration: 0.5, delay: 0.05, ease: textEase }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#F04432]" />
            <span className="h-[1px] w-20 sm:w-24 bg-[#D8D8D5]" />
          </motion.div>

          {/* Staggered Hero Heading */}
          <h1 className="font-display font-bold uppercase text-[#111111] text-[34px] sm:text-[46px] lg:text-[52px] xl:text-[58px] leading-[1.08] tracking-[-0.02em]">
            <motion.span
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.55, delay: 0.12, ease: textEase }}
              className="block"
            >
              HI, I&apos;M DHARSHINI.
            </motion.span>

            <motion.span
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.55, delay: 0.22, ease: textEase }}
              className="block"
            >
              A COMPUTER SCIENCE
            </motion.span>

            <motion.span
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.55, delay: 0.32, ease: textEase }}
              className="block"
            >
              STUDENT{' '}
              <motion.span
                animate={shouldReduceMotion ? undefined : { rotate: [0, 45, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex align-middle ml-1.5 -mt-1.5"
              >
                <CoralAsterisk className="w-[30px] h-[30px] sm:w-[40px] sm:h-[40px] lg:w-[44px] lg:h-[44px]" />
              </motion.span>
            </motion.span>
          </h1>

          {/* Tagline: LEARN * BUILD * INNOVATE */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.5, delay: 0.42, ease: textEase }}
            className="mt-4 flex flex-wrap items-center gap-2.5 sm:gap-3 text-[13px] sm:text-[15px] font-semibold uppercase tracking-[0.06em] text-[#111111]"
          >
            <span>LEARN</span>
            <CoralAsterisk className="w-3.5 h-3.5" />
            <span>BUILD</span>
            <CoralAsterisk className="w-3.5 h-3.5" />
            <span>INNOVATE</span>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.5, delay: 0.52, ease: textEase }}
            className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4"
          >
            <motion.a
              href="#projects"
              onClick={(e) => handleScrollTo(e, 'projects')}
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              className="inline-flex items-center gap-2.5 bg-[#111111] hover:bg-[#F04432] text-[#FFFFFF] px-6 py-3 rounded-[6px] text-[13px] font-medium transition-colors duration-200 cursor-pointer"
            >
              <span>Explore My Work</span>
              <span aria-hidden="true">→</span>
            </motion.a>

            <motion.a
              href="#about"
              onClick={(e) => handleScrollTo(e, 'about')}
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              className="inline-flex items-center gap-2.5 bg-transparent border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF] px-6 py-3 rounded-[6px] text-[13px] font-medium transition-colors duration-200 cursor-pointer"
            >
              <span>Know More</span>
              <span aria-hidden="true">↓</span>
            </motion.a>
          </motion.div>
        </div>

        {/* Right Column: Moderately Sized Complete B&W Portrait (z-20) over Larger Coral Geometric Burst (z-0) */}
        <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end self-center">
          <div className="relative w-[300px] sm:w-[360px] lg:w-[400px] xl:w-[420px] h-[285px] sm:h-[335px] lg:h-[365px] xl:h-[385px] flex items-end justify-center">
            {/* Coral Geometric Burst Behind Portrait — wider than portrait so arms frame top & sides clearly */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
              animate={
                introReady
                  ? shouldReduceMotion
                    ? { opacity: 1, scale: 1 }
                    : {
                        opacity: 1,
                        scale: 1,
                        y: [-5, 5, -5],
                        rotate: [-1.5, 1.5, -1.5],
                      }
                  : { opacity: 0, scale: 0.9 }
              }
              transition={{
                opacity: { duration: 0.7, delay: 0.18, ease: textEase },
                scale: { duration: 0.7, delay: 0.18, ease: textEase },
                y: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: 9, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="absolute inset-0 -translate-y-3 sm:-translate-y-4 flex items-center justify-center pointer-events-none z-0"
            >
              <CoralGeometricBurst className="w-[285px] h-[285px] sm:w-[340px] sm:h-[340px] lg:w-[380px] lg:h-[380px] xl:w-[400px] xl:h-[400px]" />
            </motion.div>

            {/* Left Coral 4-point Sparkle Star */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.6 }}
              animate={
                introReady
                  ? shouldReduceMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 1, scale: [0.95, 1.1, 0.95], y: [-4, 4, -4] }
                  : { opacity: 0, scale: 0.6 }
              }
              transition={{
                opacity: { duration: 0.5, delay: 0.35 },
                scale: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
                y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="absolute left-3 sm:left-4 top-12 sm:top-14 z-10 pointer-events-none"
            >
              <CoralSparkle className="w-4 h-4 sm:w-5 sm:h-5" />
            </motion.div>

            {/* Right Coral 4-point Sparkle Star */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.6 }}
              animate={
                introReady
                  ? shouldReduceMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 1, scale: [1.05, 0.9, 1.05], y: [4, -4, 4] }
                  : { opacity: 0, scale: 0.6 }
              }
              transition={{
                opacity: { duration: 0.5, delay: 0.4 },
                scale: { duration: 5.2, repeat: Infinity, ease: 'easeInOut' },
                y: { duration: 5.2, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="absolute right-2 sm:right-3 bottom-12 sm:bottom-14 z-10 pointer-events-none"
            >
              <CoralSparkle className="w-4 h-4 sm:w-5 sm:h-5" />
            </motion.div>

            {/* Moderately sized complete B&W portrait (uncropped object-contain) strictly above geometric decorations */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.96 }}
              animate={
                introReady
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 20, scale: 0.96 }
              }
              transition={{ duration: 0.8, delay: 0.2, ease: textEase }}
              className="relative z-20 w-[225px] sm:w-[265px] lg:w-[290px] xl:w-[305px] h-[278px] sm:h-[328px] lg:h-[358px] xl:h-[376px] flex items-end justify-center"
            >
              <img
                src={profileCutout}
                alt="Dharshini B"
                className="w-full h-full object-contain object-bottom grayscale contrast-105 block"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Diagonal Black Ticker Bar (Fully visible below portrait, Right-to-Left Continuous Marquee) */}
      <div className="relative z-30 w-[112%] -ml-[6%] mt-4 sm:mt-5 lg:mt-6 mb-7 sm:mb-9 -rotate-[3.2deg] bg-[#111111] py-3 sm:py-3.5 overflow-hidden">
        <motion.div
          animate={shouldReduceMotion ? undefined : { x: ['0%', '-50%'] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          className="flex w-max items-center"
        >
          {[0, 1].map((dupIndex) => (
            <div key={dupIndex} className="flex items-center shrink-0">
              {tickerItems.map((label) => (
                <div key={`${dupIndex}-${label}`} className="flex items-center shrink-0">
                  <span className="px-5 sm:px-7 text-[11px] sm:text-[13px] font-medium uppercase tracking-[0.14em] text-[#FFFFFF] whitespace-nowrap">
                    {label}
                  </span>
                  <CoralAsterisk className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;
