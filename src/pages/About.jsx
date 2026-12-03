import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValueEvent,
  AnimatePresence,
} from 'framer-motion';
import { Sparkles } from 'lucide-react';

// Currently Learning Stages (Section 2)
const learningStages = [
  {
    index: '01',
    title: 'Strengthening programming fundamentals',
    detail:
      'Mastering clean architectural principles, core language semantics, and writing maintainable code.',
  },
  {
    index: '02',
    title: 'Practising Data Structures and Algorithms',
    detail:
      'Sharpening computational problem-solving, optimizing space-time complexity, and writing robust logic.',
  },
  {
    index: '03',
    title: 'Exploring Machine Learning and Generative AI',
    detail:
      'Demystifying neural models, foundational architectures, API integrations, and prompt design.',
  },
  {
    index: '04',
    title: 'Improving full-stack development skills',
    detail:
      'Architecting resilient RESTful APIs, modern reactive user interfaces, and seamless databases.',
  },
  {
    index: '05',
    title: 'Experimenting with new technologies and building practical projects',
    detail:
      'Transforming conceptual ideas into deployed, tangible applications that solve real-world problems.',
  },
];

const About = () => {
  const shouldReduceMotion = useReducedMotion();

  // Pinned storytelling scroll progress for Currently Growing section
  const pinnedSectionRef = useRef(null);
  const [activeStage, setActiveStage] = useState(0);

  const { scrollYProgress: pinnedProgress } = useScroll({
    target: pinnedSectionRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(pinnedProgress, 'change', (latest) => {
    const stageIndex = Math.min(
      learningStages.length - 1,
      Math.max(0, Math.floor(latest * learningStages.length))
    );
    setActiveStage(stageIndex);
  });

  // Standard subtle reveal animation preset
  const fadeInUp = {
    initial: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-50px' },
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  };

  return (
    <article className="w-full text-[#171717] bg-[#FCFBF8] selection:bg-[#9A7B4F]/15 selection:text-[#171717]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 lg:px-12 space-y-16 sm:space-y-20 lg:space-y-24">
        
        {/* =================================================================== */}
        {/* 1. BALANCED TWO-COLUMN OPENING SECTION                              */}
        {/* =================================================================== */}
        <section className="pt-4 sm:pt-8 pb-12 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            
            {/* Left Column (55% on desktop): Label, Heading, Controlled Intro */}
            <motion.div {...fadeInUp} className="lg:col-span-7 space-y-5 text-left">
              {/* Section label with minimal champagne-gold line */}
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#9A7B4F] font-sans">
                  01 — ABOUT ME
                </span>
                <div className="h-[1px] w-10 bg-[#9A7B4F]/60" />
              </div>

              {/* Large Serif Heading */}
              <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[56px] xl:text-[62px] font-bold text-[#171717] leading-[1.1] tracking-tight">
                More Than Just a Developer.
              </h1>

              {/* Short Introduction Paragraph (Controlled Width) */}
              <p className="text-base sm:text-lg lg:text-xl text-[#6B6B6B] leading-relaxed font-normal max-w-xl pt-1">
                I'm <span className="text-[#171717] font-medium">Dharshini Balasubramaniam</span>, a
                Computer Science and Engineering student who enjoys exploring technology, experimenting
                with ideas, and creating meaningful digital experiences.
              </p>
            </motion.div>

            {/* Right Column (45% on desktop): Vertically Aligned Editorial Visual Card */}
            <motion.div
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 relative"
            >
              {/* Ambient warmth */}
              <div className="absolute inset-0 bg-[#9A7B4F]/8 rounded-3xl blur-2xl transform scale-95 pointer-events-none" />

              <div className="relative p-6 sm:p-8 rounded-3xl bg-white border border-[#ECE7DE] shadow-[0_8px_30px_rgba(23,23,23,0.03)] space-y-5 text-left">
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
                  <span className="px-3 py-1 rounded-full bg-[#FCFBF8] border border-[#ECE7DE] text-[11px] font-medium text-[#6B6B6B]">
                    AI & Intelligent Systems
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#FCFBF8] border border-[#ECE7DE] text-[11px] font-medium text-[#6B6B6B]">
                    Prompt Engineering
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#FCFBF8] border border-[#ECE7DE] text-[11px] font-medium text-[#6B6B6B]">
                    Full-Stack Web
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Subtle Section Divider */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#ECE7DE] to-transparent" />

        {/* =================================================================== */}
        {/* 2. WHAT I'M CURRENTLY LEARNING (SCROLL-DRIVEN PINNED STORYTELLING)   */}
        {/* =================================================================== */}
        <section
          ref={pinnedSectionRef}
          className="relative min-h-[220vh] sm:min-h-[250vh]"
        >
          {/* Sticky Viewport Container */}
          <div className="sticky top-20 sm:top-24 h-[calc(100vh-5rem)] max-h-[720px] flex items-center overflow-hidden py-6">
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              
              {/* Left Column: Pinned Heading & Progress Indicator */}
              <div className="lg:col-span-5 space-y-5 text-left">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#9A7B4F] font-sans">
                      02 — ACTIVE FOCUS
                    </span>
                    <div className="h-[1px] w-10 bg-[#9A7B4F]/60" />
                  </div>

                  <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#171717] leading-[1.18]">
                    Currently Growing, Always Exploring.
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-[#6B6B6B] leading-relaxed max-w-sm">
                  Continuous learning is the cornerstone of my development journey. Scroll through each stage to explore my active areas of growth.
                </p>

                {/* Interactive Stage Tracker / Progress Nav */}
                <div className="flex items-center gap-2 pt-2">
                  {learningStages.map((stage, idx) => (
                    <button
                      key={stage.index}
                      onClick={() => setActiveStage(idx)}
                      className="group relative py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7B4F] rounded"
                      aria-label={`Jump to stage ${stage.index}`}
                    >
                      <span
                        className={`block h-1.5 transition-all duration-300 rounded-full ${
                          activeStage === idx
                            ? 'w-10 bg-[#9A7B4F]'
                            : 'w-3.5 bg-[#ECE7DE] hover:bg-[#9A7B4F]/50'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs font-mono text-[#9A7B4F] font-semibold pl-2">
                    0{activeStage + 1} / 0{learningStages.length}
                  </span>
                </div>
              </div>

              {/* Right Column: Progressive Stage Card Transition */}
              <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[320px] flex items-center justify-start text-left w-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage}
                    initial={{
                      opacity: 0,
                      y: shouldReduceMotion ? 0 : 20,
                      scale: shouldReduceMotion ? 1 : 0.98,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      y: shouldReduceMotion ? 0 : -20,
                      scale: shouldReduceMotion ? 1 : 0.98,
                    }}
                    transition={{
                      duration: 0.45,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="w-full p-6 sm:p-9 rounded-3xl bg-white border border-[#ECE7DE] shadow-[0_10px_35px_rgba(23,23,23,0.035)] space-y-4"
                  >
                    <div className="flex items-center justify-between border-b border-[#ECE7DE]/80 pb-3.5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold tracking-widest text-[#9A7B4F] uppercase px-3 py-1 rounded-full bg-[#9A7B4F]/10">
                          STAGE {learningStages[activeStage].index}
                        </span>
                        <span className="text-[11px] text-[#9A7B4F] font-semibold tracking-wider uppercase font-sans hidden sm:inline-block">
                          ACTIVE FOCUS
                        </span>
                      </div>
                      <span className="text-xs text-[#6B6B6B] flex items-center gap-1.5 font-medium">
                        <Sparkles className="w-3.5 h-3.5 text-[#9A7B4F]" />
                        Continuous Growth
                      </span>
                    </div>

                    <h3 className="font-serif-display text-2xl sm:text-3xl lg:text-[32px] font-bold text-[#171717] leading-snug">
                      {learningStages[activeStage].title}.
                    </h3>

                    <p className="text-sm sm:text-base lg:text-lg text-[#6B6B6B] leading-relaxed font-normal pt-1">
                      {learningStages[activeStage].detail}
                    </p>

                    {/* Progress Indicator Bar */}
                    <div className="pt-3 flex items-center justify-between text-xs text-[#9A7B4F] font-mono">
                      <span>0{activeStage + 1} OF 0{learningStages.length}</span>
                      <div className="w-28 sm:w-36 h-1 bg-[#ECE7DE] rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-[#9A7B4F]"
                          initial={false}
                          animate={{ width: `${((activeStage + 1) / learningStages.length) * 100}%` }}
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
