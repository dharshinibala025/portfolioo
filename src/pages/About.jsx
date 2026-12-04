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

// Decorative floating particles behind cards
const floatingParticles = [
  { id: 1, size: 'w-2 h-2', left: '10%', top: '18%', duration: 5.2, delay: 0 },
  { id: 2, size: 'w-1.5 h-1.5', left: '84%', top: '14%', duration: 6.4, delay: 0.8 },
  { id: 3, size: 'w-2.5 h-2.5', left: '78%', top: '76%', duration: 7.1, delay: 0.4 },
  { id: 4, size: 'w-1.5 h-1.5', left: '16%', top: '82%', duration: 5.8, delay: 1.2 },
  { id: 5, size: 'w-2 h-2', left: '52%', top: '8%', duration: 6.8, delay: 0.5 },
  { id: 6, size: 'w-1.5 h-1.5', left: '92%', top: '48%', duration: 5.5, delay: 1.5 },
];

// Reusable animated backdrop rendered behind featured cards
const AnimatedCardBackdrop = ({ shouldReduceMotion, variant = 'primary' }) => {
  return (
    <div className="absolute -inset-6 sm:-inset-8 pointer-events-none overflow-visible">
      {/* Subtle architectural dot grid behind card */}
      <div
        className="absolute inset-4 rounded-[2rem] opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(rgba(154, 123, 79, 0.28) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
          maskImage: 'radial-gradient(ellipse at center, black 45%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 45%, transparent 78%)',
        }}
      />

      {/* Primary drifting warm gold orb */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: variant === 'primary' ? [-14, 18, -14] : [16, -16, 16],
                y: [-10, 14, -10],
                scale: [0.94, 1.08, 0.94],
                opacity: [0.5, 0.85, 0.5],
              }
        }
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-2 left-4 right-12 bottom-8 rounded-full bg-gradient-to-br from-[#9A7B4F]/16 via-[#D4B98C]/12 to-transparent blur-2xl"
      />

      {/* Secondary counter-drifting amber glow */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: variant === 'primary' ? [18, -12, 18] : [-14, 16, -14],
                y: [12, -12, 12],
                scale: [1.05, 0.92, 1.05],
                opacity: [0.35, 0.7, 0.35],
              }
        }
        transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-10 left-12 right-2 bottom-2 rounded-full bg-gradient-to-tl from-[#C5A46D]/18 via-[#9A7B4F]/10 to-transparent blur-3xl"
      />

      {/* Rotating subtle orbital ring */}
      <motion.div
        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-2 sm:inset-3 rounded-[2.2rem] border border-dashed border-[#9A7B4F]/20"
      />

      {/* Counter-rotating outer delicate ring */}
      <motion.div
        animate={shouldReduceMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 rounded-[2.6rem] border border-[#9A7B4F]/10"
      />

      {/* Floating golden spark particles */}
      {floatingParticles.map((p) => (
        <motion.span
          key={p.id}
          style={{ left: p.left, top: p.top }}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: [-8, 10, -8],
                  x: [-4, 6, -4],
                  opacity: [0.25, 0.85, 0.25],
                  scale: [0.8, 1.25, 0.8],
                }
          }
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={`absolute ${p.size} rounded-full bg-[#9A7B4F]/45 shadow-[0_0_8px_rgba(154,123,79,0.45)]`}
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

  // Active card state for the 5 About spotlight cards
  const [activeCard, setActiveCard] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Gentle auto-rotation across the 5 cards (pauses when user hovers or interacts)
  useEffect(() => {
    if (shouldReduceMotion || isPaused) return;
    const timer = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % aboutSpotlightCards.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [shouldReduceMotion, isPaused]);

  const handlePrevCard = () => {
    setIsPaused(true);
    setActiveCard((prev) => (prev - 1 + aboutSpotlightCards.length) % aboutSpotlightCards.length);
  };

  const handleNextCard = () => {
    setIsPaused(true);
    setActiveCard((prev) => (prev + 1) % aboutSpotlightCards.length);
  };

  // Staggered entrance animation presets
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
        delayChildren: 0.05,
      },
    },
  };

  const staggerItem = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const perspectiveTags = [
    'AI & Intelligent Systems',
    'Prompt Engineering',
    'Full-Stack Web',
    'RESTful APIs',
  ];

  const currentCard = aboutSpotlightCards[activeCard];
  const CurrentCardIcon = currentCard.icon;

  return (
    <article className="w-full text-[#171717] bg-[#FCFBF8] selection:bg-[#9A7B4F]/15 selection:text-[#171717]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 lg:px-12 space-y-10 sm:space-y-12">
        
        {/* =================================================================== */}
        {/* 1. BALANCED TWO-COLUMN OPENING SECTION                              */}
        {/* =================================================================== */}
        <section ref={heroSectionRef} className="pt-2 sm:pt-4 pb-4 sm:pb-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column (58% on desktop): Label, Heading, Expanded Bio & Highlights */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="lg:col-span-7 space-y-4 text-left"
            >
              {/* Section label with animated champagne-gold line */}
              <motion.div variants={staggerItem} className="flex items-center gap-3">
                <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#9A7B4F] font-sans">
                  01 — ABOUT ME
                </span>
                <motion.div
                  initial={{ scaleX: shouldReduceMotion ? 1 : 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="h-[1px] w-12 bg-[#9A7B4F]/60 origin-left"
                />
              </motion.div>

              {/* Compact Editorial Serif Heading */}
              <motion.h1
                variants={staggerItem}
                className="font-serif-display text-2xl sm:text-3xl lg:text-[36px] xl:text-[40px] font-bold text-[#171717] leading-[1.15] tracking-tight"
              >
                More Than Just a Developer.
              </motion.h1>

              {/* Expanded Introduction Paragraphs */}
              <motion.div variants={staggerItem} className="space-y-3 max-w-xl">
                <p className="text-sm sm:text-base lg:text-[17px] text-[#6B6B6B] leading-relaxed font-normal">
                  I'm <span className="text-[#171717] font-medium">Dharshini Balasubramaniam</span>, a
                  Computer Science and Engineering student at{' '}
                  <span className="text-[#171717] font-medium">K.S.R. College of Engineering</span> who
                  enjoys exploring technology, experimenting with ideas, and creating meaningful
                  digital experiences.
                </p>

                <p className="text-sm sm:text-base text-[#6B6B6B] leading-relaxed font-normal">
                  From engineering RESTful APIs with <span className="text-[#171717] font-medium">Node.js, Express.js, and MongoDB</span> during
                  my Backend Developer Internship at Touchmark Descience Pvt. Ltd. to building
                  AI-powered applications and exploring{' '}
                  <span className="text-[#171717] font-medium">Machine Learning, Generative AI, and Prompt Engineering</span>,
                  I focus on turning curiosity into practical, reliable software.
                </p>
              </motion.div>

              {/* Interactive Highlight Strip */}
              <motion.div
                variants={staggerItem}
                className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1"
              >
                {profileHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.label}
                      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                      className="group p-3.5 rounded-2xl bg-white border border-[#ECE7DE] hover:border-[#9A7B4F]/45 shadow-[0_4px_18px_rgba(23,23,23,0.025)] hover:shadow-[0_10px_28px_rgba(154,123,79,0.08)] transition-colors duration-300"
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="p-1.5 rounded-lg bg-[#9A7B4F]/10 text-[#9A7B4F] group-hover:bg-[#9A7B4F] group-hover:text-white transition-colors duration-300">
                          <Icon className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#9A7B4F]">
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
              </motion.div>
            </motion.div>

            {/* Right Column (42% on desktop): Parallax & Animated Editorial Visual Card */}
            <motion.div
              style={{ y: cardParallax }}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24, scale: shouldReduceMotion ? 1 : 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 relative"
            >
              <AnimatedCardBackdrop shouldReduceMotion={shouldReduceMotion} variant="primary" />

              <div className="relative p-6 sm:p-8 rounded-3xl bg-white/95 backdrop-blur-sm border border-[#ECE7DE] hover:border-[#9A7B4F]/40 shadow-[0_10px_35px_rgba(23,23,23,0.04)] hover:shadow-[0_16px_45px_rgba(154,123,79,0.1)] transition-all duration-500 space-y-5 text-left">
                <div className="flex items-center justify-between border-b border-[#ECE7DE] pb-4">
                  <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9A7B4F]">
                    STUDIO PERSPECTIVE
                  </span>
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#9A7B4F] opacity-50" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#9A7B4F]" />
                  </span>
                </div>

                <blockquote className="font-serif-display text-lg sm:text-xl font-medium text-[#171717] leading-relaxed italic">
                  “Passionate about building at the intersection of emerging AI, computational systems, and human-centered design.”
                </blockquote>

                <div className="pt-2 flex flex-wrap gap-2">
                  {perspectiveTags.map((tag, idx) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.04 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: 0.25 + idx * 0.06 }}
                      className="px-3 py-1 rounded-full bg-[#FCFBF8] border border-[#ECE7DE] hover:border-[#9A7B4F]/50 hover:text-[#171717] text-[11px] font-medium text-[#6B6B6B] transition-colors cursor-default"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Animated Subtle Section Divider */}
        <motion.div
          initial={{ scaleX: shouldReduceMotion ? 1 : 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#ECE7DE] to-transparent origin-center"
        />

        {/* =================================================================== */}
        {/* 2. COMPACT 5-CARD PROFILE & JOURNEY SPOTLIGHT                       */}
        {/* =================================================================== */}
        <section
          className="py-4 sm:py-6"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Heading & Interactive 5-Card Selector */}
            <motion.div
              initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 space-y-4 text-left"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#9A7B4F] font-sans">
                    02 — ACTIVE FOCUS
                  </span>
                  <motion.div
                    initial={{ scaleX: shouldReduceMotion ? 1 : 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                    className="h-[1px] w-10 bg-[#9A7B4F]/60 origin-left"
                  />
                </div>

                <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#171717] leading-[1.2]">
                  Currently Growing, Always Exploring.
                </h2>
              </div>

              <p className="text-sm sm:text-base text-[#6B6B6B] leading-relaxed max-w-sm">
                Explore five key snapshots of my experience, AI specialization, projects, academics, and certifications.
              </p>

              {/* Interactive Card Controls & Progress Dots */}
              <div className="flex items-center justify-between max-w-sm pt-1">
                <div className="flex items-center gap-2">
                  {aboutSpotlightCards.map((card, idx) => (
                    <motion.button
                      key={card.index}
                      onClick={() => {
                        setIsPaused(true);
                        setActiveCard(idx);
                      }}
                      whileHover={shouldReduceMotion ? undefined : { scale: 1.15 }}
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
                      className="group relative py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7B4F] rounded"
                      aria-label={`View card ${card.index}: ${card.category}`}
                    >
                      <span
                        className={`block h-1.5 transition-all duration-300 rounded-full ${
                          activeCard === idx
                            ? 'w-10 bg-[#9A7B4F]'
                            : 'w-3.5 bg-[#ECE7DE] hover:bg-[#9A7B4F]/50'
                        }`}
                      />
                    </motion.button>
                  ))}
                  <span className="text-xs font-mono text-[#9A7B4F] font-semibold pl-2">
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
                    className="p-2 rounded-full bg-white border border-[#ECE7DE] hover:border-[#9A7B4F]/60 text-[#6B6B6B] hover:text-[#9A7B4F] transition-colors shadow-sm"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={handleNextCard}
                    whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
                    aria-label="Next card"
                    className="p-2 rounded-full bg-white border border-[#ECE7DE] hover:border-[#9A7B4F]/60 text-[#6B6B6B] hover:text-[#9A7B4F] transition-colors shadow-sm"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Animated Spotlight Card with Rich Animated Background */}
            <div className="lg:col-span-7 relative flex items-center justify-start text-left w-full">
              <AnimatedCardBackdrop shouldReduceMotion={shouldReduceMotion} variant="secondary" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCard}
                  initial={{
                    opacity: 0,
                    y: shouldReduceMotion ? 0 : 20,
                    scale: shouldReduceMotion ? 1 : 0.97,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    y: shouldReduceMotion ? 0 : -20,
                    scale: shouldReduceMotion ? 1 : 0.97,
                  }}
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  transition={{
                    duration: 0.45,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative w-full p-6 sm:p-8 rounded-3xl bg-white/95 backdrop-blur-sm border border-[#ECE7DE] hover:border-[#9A7B4F]/40 shadow-[0_12px_40px_rgba(23,23,23,0.045)] hover:shadow-[0_18px_48px_rgba(154,123,79,0.1)] transition-colors duration-300 space-y-4 overflow-hidden"
                >
                  {/* Subtle animated sheen inside card surface */}
                  {!shouldReduceMotion && (
                    <motion.div
                      key={`sheen-${activeCard}`}
                      initial={{ x: '-120%', opacity: 0.35 }}
                      animate={{ x: '160%', opacity: 0 }}
                      transition={{ duration: 1.4, ease: 'easeOut' }}
                      className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#9A7B4F]/10 to-transparent skew-x-12 pointer-events-none"
                    />
                  )}

                  <div className="flex items-center justify-between border-b border-[#ECE7DE]/80 pb-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="p-1.5 rounded-xl bg-[#9A7B4F]/10 text-[#9A7B4F]">
                        <CurrentCardIcon className="w-4 h-4" />
                      </span>
                      <span className="text-xs font-mono font-bold tracking-widest text-[#9A7B4F] uppercase px-2.5 py-1 rounded-full bg-[#9A7B4F]/10">
                        {currentCard.index} · {currentCard.badge}
                      </span>
                    </div>
                    <span className="text-xs text-[#6B6B6B] hidden sm:flex items-center gap-1.5 font-medium">
                      <motion.span
                        animate={shouldReduceMotion ? undefined : { rotate: [0, 15, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                        className="inline-flex"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#9A7B4F]" />
                      </motion.span>
                      {currentCard.category}
                    </span>
                  </div>

                  <h3 className="font-serif-display text-xl sm:text-2xl lg:text-[26px] font-bold text-[#171717] leading-snug">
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
                        transition={{ duration: 0.3, delay: 0.08 + idx * 0.05 }}
                        className="px-3 py-1 rounded-full bg-[#FCFBF8] border border-[#ECE7DE] text-[11px] font-medium text-[#6B6B6B]"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>

                  {/* Progress Indicator Bar */}
                  <div className="pt-2 flex items-center justify-between text-xs text-[#9A7B4F] font-mono">
                    <span>0{activeCard + 1} OF 0{aboutSpotlightCards.length}</span>
                    <div className="w-28 sm:w-36 h-1 bg-[#ECE7DE] rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-[#9A7B4F]"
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
        </section>

      </div>
    </article>
  );
};

export default About;
