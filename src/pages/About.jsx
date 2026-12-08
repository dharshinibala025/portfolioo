import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  AnimatePresence,
} from 'framer-motion';
import {
  Sparkles,
  Briefcase,
  GraduationCap,
  Award,
  Code2,
  Cpu,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

// Left-column profile highlights
const profileHighlights = [
  {
    icon: Briefcase,
    label: 'Experience',
    value: 'Backend Developer Intern',
    sub: 'Touchmark Descience Pvt. Ltd.',
  },
  {
    icon: GraduationCap,
    label: 'Academics',
    value: 'B.E. CSE · 8.15 CGPA',
    sub: 'K.S.R. College of Engineering',
  },
  {
    icon: Award,
    label: 'Certifications',
    value: 'Gen AI & IoT Elite+Silver',
    sub: 'AICTE EduSkills · NPTEL IIT',
  },
];

// 5 Detailed About Cards (Section 2)
const aboutSpotlightCards = [
  {
    index: '01',
    badge: 'INDUSTRY EXPERIENCE',
    category: 'Backend Engineering',
    icon: Briefcase,
    title: 'Backend Developer Intern at Touchmark Descience Pvt. Ltd.',
    detail:
      'Engineered RESTful backend services using Node.js, Express.js, and MongoDB for a real-world Hostel Management System—implementing Mongoose data modeling, JWT authentication, and role-based access control.',
    highlights: ['Node.js', 'Express.js', 'MongoDB', 'JWT Auth'],
  },
  {
    index: '02',
    badge: 'AI SPECIALIZATION',
    category: 'Generative AI & LLMs',
    icon: Cpu,
    title: 'Generative AI, LLMs & Prompt Engineering',
    detail:
      'Completed the AICTE EduSkills Gen AI Virtual Internship (Jan–Mar 2026) and Infosys Springboard Generative AI for All, applying zero-shot/few-shot prompt design, LLM APIs, and responsible AI workflows.',
    highlights: ['Prompt Engineering', 'LLMs', 'AI ChatBot', 'NLP'],
  },
  {
    index: '03',
    badge: 'SHIPPED PROJECTS',
    category: 'Full-Stack & OOP',
    icon: Code2,
    title: 'Building End-to-End Web & Java Applications',
    detail:
      'Built practical applications including HostelHub Management System, Health & Fitness Tracker, an AI Based ChatBot powered by SQLite and NLP, and a Java Habit Tracker grounded in clean OOP principles.',
    highlights: ['React.js', 'REST APIs', 'Java OOP', 'SQLite'],
  },
  {
    index: '04',
    badge: 'ACADEMIC FOUNDATION',
    category: 'K.S.R. College of Engineering',
    icon: GraduationCap,
    title: 'B.E. Computer Science & Engineering (8.15 CGPA)',
    detail:
      'Pursuing B.E. CSE (2024–2028) at K.S.R. College of Engineering, Thiruchengode with an 8.15 CGPA through the 4th semester, building strong foundations in Python, Java, C, and relational/NoSQL databases.',
    highlights: ['Python', 'Java & C', 'MySQL', 'DSA & Problem Solving'],
  },
  {
    index: '05',
    badge: 'CERTIFIED MILESTONES',
    category: 'IIT & University Honors',
    icon: Award,
    title: 'NPTEL Elite+Silver IoT & Core Programming Honors',
    detail:
      'Secured 79% (Elite+Silver) in the NPTEL IIT Internet of Things online certification and earned First Class in Programming in C and C++ from Bharathidasan University (IECD).',
    highlights: ['NPTEL IoT (79%)', 'C & C++ First Class', 'Postman', 'Git & GitHub'],
  },
];

// Clean, full-page ambient nodes distributed across the entire About canvas
const ambientNodes = [
  { id: 1, size: 'w-1.5 h-1.5', left: '8%', top: '14%', duration: 7.2, delay: 0 },
  { id: 2, size: 'w-2 h-2', left: '24%', top: '78%', duration: 8.6, delay: 0.7 },
  { id: 3, size: 'w-1.5 h-1.5', left: '42%', top: '11%', duration: 7.8, delay: 1.4 },
  { id: 4, size: 'w-2 h-2', left: '58%', top: '86%', duration: 9.1, delay: 0.4 },
  { id: 5, size: 'w-1.5 h-1.5', left: '76%', top: '18%', duration: 6.9, delay: 1.1 },
  { id: 6, size: 'w-2 h-2', left: '91%', top: '42%', duration: 8.4, delay: 0.3 },
  { id: 7, size: 'w-1.5 h-1.5', left: '14%', top: '48%', duration: 7.6, delay: 1.8 },
  { id: 8, size: 'w-1.5 h-1.5', left: '86%', top: '78%', duration: 8.2, delay: 0.9 },
];

// Full-page, clean & neat architectural UI background animation
const AboutPageBackground = ({ shouldReduceMotion }) => {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden select-none"
    >
      {/* Subtle full-page architectural dot grid */}
      <div
        className="absolute inset-0 opacity-75"
        style={{
          backgroundImage:
            'radial-gradient(rgba(168, 123, 44, 0.24) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
        }}
      />

      {/* Clean UI guide hairlines */}
      <div className="absolute inset-0 opacity-55">
        <div className="absolute inset-y-0 left-[12%] w-px bg-gradient-to-b from-transparent via-[#C49545]/20 to-transparent" />
        <div className="absolute inset-y-0 right-[12%] w-px bg-gradient-to-b from-transparent via-[#C49545]/20 to-transparent" />
        <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[#C49545]/16 to-transparent" />
      </div>

      {/* Primary slow-drifting warm gold wash (upper-left to center) */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                y: ['-3%', '4%', '-3%'],
                scale: [0.96, 1.05, 0.96],
              }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-28 left-[8%] w-[540px] h-[540px] rounded-full bg-gradient-to-br from-[#C49545]/22 via-[#D8AB57]/12 to-transparent blur-3xl"
      />

      {/* Secondary gentle deep ochre & sand wash (lower-right) */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                y: ['4%', '-4%', '4%'],
                scale: [1.04, 0.95, 1.04],
              }
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-32 right-[8%] w-[600px] h-[600px] rounded-full bg-gradient-to-tl from-[#A87B2C]/18 via-[#C49545]/12 to-transparent blur-3xl"
      />

      {/* Subtle mid-canvas warm tonal anchor */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                opacity: [0.35, 0.6, 0.35],
                scale: [0.98, 1.04, 0.98],
              }
        }
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 left-1/3 w-[480px] h-[360px] rounded-full bg-[#171717]/[0.035] blur-3xl"
      />

      {/* Clean sweeping diagonal sheen across the full page */}
      {!shouldReduceMotion && (
        <motion.div
          animate={{ x: ['-40%', '140%'] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut', repeatDelay: 2 }}
          className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#FBF9F4]/30 to-transparent -skew-x-12"
        />
      )}

      {/* Large, clean geometric orbital arcs spanning the full background */}
      <motion.div
        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
        className="absolute -top-40 right-[-10%] w-[640px] h-[640px] rounded-full border border-[#C49545]/20"
      >
        <span className="absolute top-1/2 -left-1 w-2 h-2 rounded-full bg-[#C49545]/55 shadow-[0_0_10px_rgba(196,149,69,0.5)]" />
      </motion.div>

      <motion.div
        animate={shouldReduceMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 100, repeat: Infinity, ease: 'linear' }}
        className="absolute -bottom-48 left-[-12%] w-[720px] h-[720px] rounded-full border border-[#A87B2C]/15"
      >
        <span className="absolute top-12 right-1/4 w-1.5 h-1.5 rounded-full bg-[#C49545]/50 shadow-[0_0_8px_rgba(196,149,69,0.45)]" />
      </motion.div>

      {/* Neat floating precision nodes across the full canvas */}
      {ambientNodes.map((node) => (
        <motion.span
          key={node.id}
          style={{ left: node.left, top: node.top }}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: [-8, 8, -8],
                  opacity: [0.35, 0.8, 0.35],
                }
          }
          transition={{
            duration: node.duration,
            delay: node.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={`absolute ${node.size} rounded-full bg-[#C49545]/55 ring-4 ring-[#C49545]/12`}
        />
      ))}
    </div>
  );
};

const About = () => {
  const shouldReduceMotion = useReducedMotion();

  // Scroll parallax for the opening section card
  const heroSectionRef = useRef(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroSectionRef,
    offset: ['start end', 'end start'],
  });
  const cardParallax = useTransform(
    heroProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [14, -14]
  );

  // Scroll-driven single-card showcase for Section 2 (02 — ACTIVE FOCUS)
  const focusSectionRef = useRef(null);
  const { scrollYProgress: focusProgress } = useScroll({
    target: focusSectionRef,
    offset: ['start start', 'end end'],
  });

  const [activeCard, setActiveCard] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    return focusProgress.on('change', (latest) => {
      const nextIdx = Math.min(
        aboutSpotlightCards.length - 1,
        Math.max(0, Math.floor(latest * aboutSpotlightCards.length))
      );
      setActiveCard((prev) => {
        if (prev !== nextIdx) {
          setDirection(nextIdx > prev ? 1 : -1);
        }
        return nextIdx;
      });
    });
  }, [focusProgress]);

  const scrollToCard = (idx) => {
    const clampedIdx = Math.min(aboutSpotlightCards.length - 1, Math.max(0, idx));
    const el = focusSectionRef.current;
    if (!el) return;

    const sectionTop = el.getBoundingClientRect().top + window.scrollY;
    const scrollableDistance = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetProgress = (clampedIdx + 0.5) / aboutSpotlightCards.length;
    const targetY = sectionTop + targetProgress * scrollableDistance;

    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const handlePrevCard = () => {
    scrollToCard((activeCard - 1 + aboutSpotlightCards.length) % aboutSpotlightCards.length);
  };

  const handleNextCard = () => {
    scrollToCard((activeCard + 1) % aboutSpotlightCards.length);
  };

  const currentCard = aboutSpotlightCards[activeCard];
  const CurrentCardIcon = currentCard.icon;

  const perspectiveTags = [
    'AI & Intelligent Systems',
    'Prompt Engineering',
    'Full-Stack Web',
    'RESTful APIs',
  ];

  return (
    <article className="relative w-full overflow-x-clip text-[#171717] bg-gradient-to-b from-[#EDE8DC] via-[#E8E2D4] to-[#EDE8DC] border-y border-[#DFD7C6] selection:bg-[#C49545]/25 selection:text-[#171717]">
      <AboutPageBackground shouldReduceMotion={shouldReduceMotion} />

      <div className="relative z-10 w-full px-6 sm:px-10 lg:px-16 xl:px-24">
        
        {/* =================================================================== */}
        {/* 1. FULL-SCREEN FLUID OPENING SECTION                                */}
        {/* =================================================================== */}
        <section
          ref={heroSectionRef}
          className="min-h-[calc(100vh-5rem)] flex items-center py-10 sm:py-14"
        >
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 xl:gap-20 items-center">
            
            {/* Left Column (58% on desktop): Label, Heading, Expanded Bio & Highlights */}
            <div className="lg:col-span-7 space-y-4 text-left">
              {/* Section label with animated signature gold line */}
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#9E7328] font-sans">
                  01 — ABOUT ME
                </span>
                <motion.div
                  animate={shouldReduceMotion ? undefined : { scaleX: [0.85, 1.15, 0.85], opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-[1.5px] w-12 bg-gradient-to-r from-[#C49545] to-[#D8AB57]/40 origin-left rounded-full"
                />
              </div>

              {/* Compact Editorial Serif Heading with Animated #C49545 Gold Highlight */}
              <h1 className="font-serif-display text-2xl sm:text-3xl lg:text-[36px] xl:text-[40px] font-bold text-[#171717] leading-[1.15] tracking-tight">
                More Than Just a{' '}
                <span className="relative inline-block">
                  <motion.span
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : { backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }
                    }
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                    style={{
                      backgroundImage:
                        'linear-gradient(110deg, #A87B2C 0%, #C49545 38%, #E2BA6E 50%, #C49545 62%, #A87B2C 100%)',
                      backgroundSize: '220% 100%',
                    }}
                    className="bg-clip-text text-transparent"
                  >
                    Developer.
                  </motion.span>
                  <motion.span
                    animate={shouldReduceMotion ? undefined : { opacity: [0.45, 0.9, 0.45], scaleX: [0.92, 1, 0.92] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-[#C49545]/20 via-[#C49545] to-[#C49545]/20"
                  />
                </span>
              </h1>

              {/* Expanded Introduction Paragraphs */}
              <div className="space-y-3.5 max-w-2xl">
                <p className="text-sm sm:text-base lg:text-[17px] text-[#57544E] leading-relaxed font-normal">
                  I'm{' '}
                  <span className="text-[#171717] font-semibold underline decoration-[#C49545]/65 decoration-2 underline-offset-4">
                    Dharshini Balasubramaniam
                  </span>
                  , a Computer Science and Engineering student at{' '}
                  <span className="text-[#171717] font-medium">K.S.R. College of Engineering</span> who
                  enjoys exploring technology, experimenting with ideas, and creating meaningful
                  digital experiences.
                </p>

                <p className="text-sm sm:text-base text-[#57544E] leading-relaxed font-normal">
                  From engineering RESTful APIs with <span className="text-[#171717] font-medium">Node.js, Express.js, and MongoDB</span> during
                  my Backend Developer Internship at Touchmark Descience Pvt. Ltd. to building
                  AI-powered applications and exploring{' '}
                  <span className="text-[#171717] font-medium">Machine Learning, Generative AI, and Prompt Engineering</span>,
                  I focus on turning curiosity into practical, reliable software.
                </p>
              </div>

              {/* Interactive Highlight Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {profileHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.label}
                      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                      className="group p-3.5 rounded-2xl bg-white border border-[#DED6C6] hover:border-[#C49545]/70 shadow-[0_4px_18px_rgba(23,23,23,0.03)] hover:shadow-[0_12px_28px_rgba(196,149,69,0.14)] transition-colors duration-300"
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="p-1.5 rounded-lg bg-[#C49545]/12 text-[#A87B2C] group-hover:bg-[#C49545] group-hover:text-white transition-colors duration-300">
                          <Icon className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#A87B2C]">
                          {item.label}
                        </span>
                      </div>
                      <p className="text-xs sm:text-[13px] font-semibold text-[#171717] leading-snug">
                        {item.value}
                      </p>
                      <p className="text-[11px] text-[#6B6B6B] mt-0.5 leading-snug">
                        {item.sub}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Right Column (42% on desktop): Parallax & Editorial Visual Card */}
            <motion.div
              style={{ y: cardParallax }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative overflow-hidden p-6 sm:p-8 rounded-3xl bg-white/95 backdrop-blur-sm border border-[#DED6C6] hover:border-[#C49545]/70 shadow-[0_12px_36px_rgba(23,23,23,0.06)] hover:shadow-[0_18px_48px_rgba(196,149,69,0.16)] transition-all duration-500 space-y-5 text-left">
                {/* Animated #C49545 top accent hairline */}
                <motion.div
                  animate={shouldReduceMotion ? undefined : { x: ['-35%', '35%', '-35%'] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C49545] to-transparent"
                />

                <div className="flex items-center justify-between border-b border-[#ECE7DE] pb-4">
                  <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#A87B2C]">
                    STUDIO PERSPECTIVE
                  </span>
                  <span className="flex h-2.5 w-2.5 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C49545] opacity-60" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#C49545]" />
                  </span>
                </div>

                <blockquote className="font-serif-display text-lg sm:text-xl font-medium text-[#171717] leading-relaxed italic">
                  <span className="text-[#C49545] font-bold not-italic mr-1">“</span>
                  Passionate about building at the intersection of emerging AI, computational systems, and human-centered design.
                  <span className="text-[#C49545] font-bold not-italic ml-1">”</span>
                </blockquote>

                <div className="pt-2 flex flex-wrap gap-2">
                  {perspectiveTags.map((tag) => (
                    <motion.span
                      key={tag}
                      whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.04 }}
                      transition={{ duration: 0.2 }}
                      className="px-3 py-1 rounded-full bg-[#FCFBF8] border border-[#ECE7DE] hover:border-[#C49545]/70 hover:bg-[#C49545]/10 hover:text-[#9E7328] text-[11px] font-medium text-[#6B6B6B] transition-colors cursor-default"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Subtle Section Divider with Signature Gold Accent */}
        <div className="relative flex items-center justify-center">
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#C49545]/45 to-transparent" />
          <span className="absolute w-2 h-2 rotate-45 bg-[#C49545]/75 ring-4 ring-[#EAE4D7]" />
        </div>

        {/* =================================================================== */}
        {/* 2. SCROLL-PINNED SINGLE-CARD ACTIVITY FOCUS SHOWCASE                */}
        {/* =================================================================== */}
        <section ref={focusSectionRef} className="relative h-[280vh]">
          <div className="sticky top-[76px] min-h-[calc(100vh-76px)] flex items-center py-6 sm:py-10">
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 xl:gap-20 items-center">
              
              {/* Left Column: Heading, Scroll Progress & Controls */}
              <div className="lg:col-span-5 space-y-4 sm:space-y-5 text-left">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#9E7328] font-sans">
                      02 — ACTIVE FOCUS
                    </span>
                    <motion.div
                      animate={shouldReduceMotion ? undefined : { scaleX: [0.85, 1.15, 0.85], opacity: [0.7, 1, 0.7] }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                      className="h-[1.5px] w-10 bg-gradient-to-r from-[#C49545] to-[#D8AB57]/40 origin-left rounded-full"
                    />
                  </div>

                  <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#171717] leading-[1.2]">
                    Currently Growing,{' '}
                    <motion.span
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : { backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }
                      }
                      transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                      style={{
                        backgroundImage:
                          'linear-gradient(110deg, #A87B2C 0%, #C49545 38%, #E2BA6E 50%, #C49545 62%, #A87B2C 100%)',
                        backgroundSize: '220% 100%',
                      }}
                      className="bg-clip-text text-transparent inline-block"
                    >
                      Always Exploring.
                    </motion.span>
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-[#57544E] leading-relaxed max-w-md">
                  Scroll to cycle through five key snapshots of my experience, AI specialization, projects, academics, and certifications.
                </p>

                {/* Scroll Progress Track & Interactive Controls */}
                <div className="space-y-3 max-w-md pt-1">
                  {/* Continuous scroll progress bar */}
                  <div className="w-full h-[2px] bg-[#D4CCBC]/70 rounded-full overflow-hidden">
                    <motion.div
                      style={{ scaleX: focusProgress }}
                      className="h-full origin-left bg-gradient-to-r from-[#A87B2C] via-[#C49545] to-[#D8AB57]"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {aboutSpotlightCards.map((card, idx) => (
                        <motion.button
                          key={card.index}
                          type="button"
                          onClick={() => scrollToCard(idx)}
                          whileHover={shouldReduceMotion ? undefined : { scale: 1.15 }}
                          whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
                          className="group relative py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49545] rounded"
                          aria-label={`View card ${card.index}: ${card.category}`}
                        >
                          <span
                            className={`block h-1.5 transition-all duration-300 rounded-full ${
                              activeCard === idx
                                ? 'w-10 bg-gradient-to-r from-[#A87B2C] via-[#C49545] to-[#D8AB57]'
                                : 'w-3.5 bg-[#D4CCBC] hover:bg-[#C49545]/60'
                            }`}
                          />
                        </motion.button>
                      ))}
                      <span className="text-xs font-mono text-[#9E7328] font-semibold pl-2">
                        0{activeCard + 1} / 0{aboutSpotlightCards.length}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <motion.button
                        type="button"
                        onClick={handlePrevCard}
                        whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
                        aria-label="Previous card"
                        className="p-2 rounded-full bg-white/95 border border-[#DED6C6] hover:border-[#C49545] text-[#57544E] hover:text-[#A87B2C] transition-colors shadow-sm"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </motion.button>
                      <motion.button
                        type="button"
                        onClick={handleNextCard}
                        whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
                        aria-label="Next card"
                        className="p-2 rounded-full bg-white/95 border border-[#DED6C6] hover:border-[#C49545] text-[#57544E] hover:text-[#A87B2C] transition-colors shadow-sm"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Single Static-Position Card Animated by Scroll */}
              <div className="lg:col-span-7 relative flex items-center justify-start text-left w-full">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={activeCard}
                    custom={direction}
                    initial={{
                      opacity: 0,
                      y: shouldReduceMotion ? 0 : direction * 28,
                      scale: shouldReduceMotion ? 1 : 0.97,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      y: shouldReduceMotion ? 0 : direction * -28,
                      scale: shouldReduceMotion ? 1 : 0.97,
                    }}
                    whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                    transition={{
                      duration: 0.4,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative w-full p-6 sm:p-8 lg:p-10 rounded-3xl bg-white/95 backdrop-blur-sm border border-[#DED6C6] hover:border-[#C49545]/75 shadow-[0_14px_44px_rgba(23,23,23,0.06)] hover:shadow-[0_18px_48px_rgba(196,149,69,0.16)] transition-colors duration-300 space-y-4 overflow-hidden"
                  >
                    {/* Animated #C49545 top accent hairline */}
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C49545]/85 to-transparent pointer-events-none" />

                    {/* Subtle animated gold sheen sweeping inside card on change */}
                    {!shouldReduceMotion && (
                      <motion.div
                        key={`sheen-${activeCard}`}
                        initial={{ x: '-120%', opacity: 0.45 }}
                        animate={{ x: '160%', opacity: 0 }}
                        transition={{ duration: 1.3, ease: 'easeOut' }}
                        className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#C49545]/15 to-transparent skew-x-12 pointer-events-none"
                      />
                    )}

                    <div className="flex items-center justify-between border-b border-[#ECE7DE]/80 pb-3.5">
                      <div className="flex items-center gap-2.5">
                        <span className="p-1.5 rounded-xl bg-[#C49545]/12 text-[#A87B2C]">
                          <CurrentCardIcon className="w-4 h-4" />
                        </span>
                        <span className="text-xs font-mono font-bold tracking-widest text-[#A87B2C] uppercase px-2.5 py-1 rounded-full bg-[#C49545]/12 border border-[#C49545]/20">
                          {currentCard.index} · {currentCard.badge}
                        </span>
                      </div>
                      <span className="text-xs text-[#6B6B6B] hidden sm:flex items-center gap-1.5 font-medium">
                        <motion.span
                          animate={shouldReduceMotion ? undefined : { rotate: [0, 15, -10, 0] }}
                          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                          className="inline-flex"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-[#C49545]" />
                        </motion.span>
                        {currentCard.category}
                      </span>
                    </div>

                    <h3 className="font-serif-display text-xl sm:text-2xl lg:text-[28px] font-bold text-[#171717] leading-snug">
                      {currentCard.title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#6B6B6B] leading-relaxed font-normal">
                      {currentCard.detail}
                    </p>

                    {/* Valid skill/highlight tags for this card */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {currentCard.highlights.map((tag, idx) => (
                        <motion.span
                          key={tag}
                          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: 0.06 + idx * 0.04 }}
                          className="px-3 py-1 rounded-full bg-[#FCFBF8] border border-[#ECE7DE] hover:border-[#C49545]/50 text-[11px] font-medium text-[#6B6B6B] transition-colors"
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>

                    {/* Progress Indicator Bar */}
                    <div className="pt-2 flex items-center justify-between text-xs text-[#A87B2C] font-mono">
                      <span>0{activeCard + 1} OF 0{aboutSpotlightCards.length}</span>
                      <div className="w-28 sm:w-36 h-1.5 bg-[#ECE7DE] rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-[#A87B2C] via-[#C49545] to-[#D8AB57]"
                          initial={false}
                          animate={{ width: `${((activeCard + 1) / aboutSpotlightCards.length) * 100}%` }}
                          transition={{ duration: 0.35, ease: 'easeOut' }}
                        />
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>
          </div>
        </section>

      </div>
    </article>
  );
};

export default About;
