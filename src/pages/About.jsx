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
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'radial-gradient(rgba(110, 86, 52, 0.24) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
        }}
      />

      {/* Clean UI guide hairlines */}
      <div className="absolute inset-0 opacity-50">
        <div className="absolute inset-y-0 left-[12%] w-px bg-gradient-to-b from-transparent via-[#8C6D43]/15 to-transparent" />
        <div className="absolute inset-y-0 right-[12%] w-px bg-gradient-to-b from-transparent via-[#8C6D43]/15 to-transparent" />
        <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[#8C6D43]/12 to-transparent" />
      </div>

      {/* Primary slow-drifting warm bronze wash (upper-left to center) */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: ['-4%', '5%', '-4%'],
                y: ['-3%', '4%', '-3%'],
                scale: [0.96, 1.06, 0.96],
              }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-28 -left-24 w-[540px] h-[540px] rounded-full bg-gradient-to-br from-[#8A6B42]/20 via-[#B09164]/12 to-transparent blur-3xl"
      />

      {/* Secondary counter-drifting deep sand & charcoal wash (lower-right) */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: ['4%', '-5%', '4%'],
                y: ['4%', '-4%', '4%'],
                scale: [1.04, 0.95, 1.04],
              }
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-32 -right-24 w-[620px] h-[620px] rounded-full bg-gradient-to-tl from-[#6E532D]/18 via-[#9A7B4F]/10 to-transparent blur-3xl"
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
        className="absolute -top-40 right-[-10%] w-[640px] h-[640px] rounded-full border border-[#8A6B42]/15"
      >
        <span className="absolute top-1/2 -left-1 w-2 h-2 rounded-full bg-[#8A6B42]/35" />
      </motion.div>

      <motion.div
        animate={shouldReduceMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 100, repeat: Infinity, ease: 'linear' }}
        className="absolute -bottom-48 left-[-12%] w-[720px] h-[720px] rounded-full border border-[#6E532D]/12"
      >
        <span className="absolute top-12 right-1/4 w-1.5 h-1.5 rounded-full bg-[#6E532D]/35" />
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
                  opacity: [0.3, 0.7, 0.3],
                }
          }
          transition={{
            duration: node.duration,
            delay: node.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={`absolute ${node.size} rounded-full bg-[#7D613A]/45 ring-4 ring-[#8A6B42]/10`}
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
    <article className="relative w-full overflow-hidden py-12 sm:py-16 text-[#171717] bg-gradient-to-b from-[#EDE8DC] via-[#E8E2D4] to-[#EDE8DC] border-y border-[#DFD7C6] selection:bg-[#8A6B42]/20 selection:text-[#171717]">
      <AboutPageBackground shouldReduceMotion={shouldReduceMotion} />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-12 lg:px-20">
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
                <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#85683E] font-sans">
                  01 — ABOUT ME
                </span>
                <motion.div
                  initial={{ scaleX: shouldReduceMotion ? 1 : 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="h-[1px] w-12 bg-[#85683E]/60 origin-left"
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
                <p className="text-sm sm:text-base lg:text-[17px] text-[#57544E] leading-relaxed font-normal">
                  I'm <span className="text-[#171717] font-medium">Dharshini Balasubramaniam</span>, a
                  Computer Science and Engineering student at{' '}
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

            {/* Right Column (42% on desktop): Parallax & Editorial Visual Card */}
            <motion.div
              style={{ y: cardParallax }}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24, scale: shouldReduceMotion ? 1 : 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 relative"
            >
              <div className="relative p-6 sm:p-8 rounded-3xl bg-white/95 backdrop-blur-sm border border-[#DED6C6] hover:border-[#9A7B4F]/50 shadow-[0_12px_36px_rgba(23,23,23,0.06)] hover:shadow-[0_18px_48px_rgba(138,107,66,0.12)] transition-all duration-500 space-y-5 text-left">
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
          className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4CCBC] to-transparent origin-center"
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
                  <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#85683E] font-sans">
                    02 — ACTIVE FOCUS
                  </span>
                  <motion.div
                    initial={{ scaleX: shouldReduceMotion ? 1 : 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                    className="h-[1px] w-10 bg-[#85683E]/60 origin-left"
                  />
                </div>

                <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#171717] leading-[1.2]">
                  Currently Growing, Always Exploring.
                </h2>
              </div>

              <p className="text-sm sm:text-base text-[#57544E] leading-relaxed max-w-sm">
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
                            ? 'w-10 bg-[#85683E]'
                            : 'w-3.5 bg-[#D4CCBC] hover:bg-[#85683E]/50'
                        }`}
                      />
                    </motion.button>
                  ))}
                  <span className="text-xs font-mono text-[#85683E] font-semibold pl-2">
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
                    className="p-2 rounded-full bg-white/95 border border-[#DED6C6] hover:border-[#9A7B4F]/60 text-[#57544E] hover:text-[#85683E] transition-colors shadow-sm"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={handleNextCard}
                    whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
                    aria-label="Next card"
                    className="p-2 rounded-full bg-white/95 border border-[#DED6C6] hover:border-[#9A7B4F]/60 text-[#57544E] hover:text-[#85683E] transition-colors shadow-sm"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Animated Spotlight Card */}
            <div className="lg:col-span-7 relative flex items-center justify-start text-left w-full">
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
                  className="relative w-full p-6 sm:p-8 rounded-3xl bg-white/95 backdrop-blur-sm border border-[#DED6C6] hover:border-[#9A7B4F]/50 shadow-[0_12px_40px_rgba(23,23,23,0.06)] hover:shadow-[0_18px_48px_rgba(138,107,66,0.12)] transition-colors duration-300 space-y-4 overflow-hidden"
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
      </div>
    </article>
  );
};

export default About;
