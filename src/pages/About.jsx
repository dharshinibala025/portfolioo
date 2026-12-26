import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Briefcase,
  GraduationCap,
  Award,
  Code2,
  Cpu,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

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

const perspectiveTags = [
  'AI & Intelligent Systems',
  'Prompt Engineering',
  'Full-Stack Web',
  'RESTful APIs',
];

const About = () => {
  const shouldReduceMotion = useReducedMotion();
  const [activeCard, setActiveCard] = useState(0);
  const [direction, setDirection] = useState(1);

  const selectCard = (index) => {
    const next = (index + aboutSpotlightCards.length) % aboutSpotlightCards.length;
    setDirection(next > activeCard ? 1 : -1);
    setActiveCard(next);
  };

  const currentCard = aboutSpotlightCards[activeCard];
  const CurrentCardIcon = currentCard.icon;

  return (
    <article className="relative w-full overflow-x-clip bg-[#FFFFFF] text-[#111111] border-y border-[#D8D8D5]">
      <div className="section-shell py-20 lg:py-28 space-y-24 lg:space-y-32">
        <motion.section
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-20 items-center"
        >
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="eyebrow-badge">
              <span className="h-2 w-2 rounded-full bg-[#F04432]" />
              <span>01 — ABOUT ME</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#111111] leading-[1.12] tracking-[-0.02em]">
              More Than Just a{' '}
              <span className="relative inline-block text-[#F04432]">
                Developer.
                <span className="absolute -bottom-1 left-0 right-0 h-[3px] bg-[#111111]" />
              </span>
            </h1>

            <div className="space-y-4 max-w-2xl text-sm sm:text-base text-[#777777] leading-relaxed">
              <p>
                I&apos;m{' '}
                <span className="text-[#111111] font-semibold underline decoration-[#F04432] decoration-2 underline-offset-4">
                  Dharshini Balasubramaniam
                </span>
                , a Computer Science and Engineering student at{' '}
                <span className="text-[#111111] font-medium">K.S.R. College of Engineering</span> who
                enjoys exploring technology, experimenting with ideas, and creating meaningful
                digital experiences.
              </p>

              <p>
                From engineering RESTful APIs with{' '}
                <span className="text-[#111111] font-medium">Node.js, Express.js, and MongoDB</span>{' '}
                during my Backend Developer Internship at Touchmark Descience Pvt. Ltd. to building
                AI-powered applications and exploring{' '}
                <span className="text-[#111111] font-medium">
                  Machine Learning, Generative AI, and Prompt Engineering
                </span>
                , I focus on turning curiosity into practical, reliable software.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {profileHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="group rounded-2xl border border-[#D8D8D5] bg-[#F5F5F3] p-4 transition-colors duration-200 hover:border-[#F04432]"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="inline-flex items-center justify-center rounded-lg bg-[#111111] p-1.5 text-[#FFFFFF] transition-colors duration-200 group-hover:bg-[#F04432]">
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#777777]">
                        {item.label}
                      </span>
                    </div>
                    <p className="font-display text-[13px] font-bold text-[#111111] leading-snug">
                      {item.value}
                    </p>
                    <p className="text-[11px] text-[#777777] mt-1 leading-snug">{item.sub}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-[#111111] text-[#FFFFFF] p-7 sm:p-9 space-y-6 border border-[#111111]">
              <div className="h-[3px] w-14 bg-[#F04432]" />
              <div className="flex items-center justify-between border-b border-[#FFFFFF]/15 pb-4">
                <span className="font-display text-[11px] font-bold tracking-[0.2em] uppercase text-[#FFFFFF]/70">
                  Studio Perspective
                </span>
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F04432] opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#F04432]" />
                </span>
              </div>

              <blockquote className="font-display text-lg sm:text-xl font-medium text-[#FFFFFF] leading-relaxed">
                <span className="text-[#F04432] font-bold mr-1">&ldquo;</span>
                Passionate about building at the intersection of emerging AI, computational systems,
                and human-centered design.
                <span className="text-[#F04432] font-bold ml-1">&rdquo;</span>
              </blockquote>

              <div className="pt-2 flex flex-wrap gap-2">
                {perspectiveTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#FFFFFF]/20 bg-[#FFFFFF]/5 px-3 py-1 text-[11px] font-medium text-[#FFFFFF]/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        <div className="relative flex items-center justify-center">
          <div className="w-full h-[1px] bg-[#D8D8D5]" />
          <span className="absolute h-2.5 w-2.5 rotate-45 bg-[#F04432] ring-4 ring-[#FFFFFF]" />
        </div>

        <motion.section
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-20 items-center"
        >
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="eyebrow-badge">
              <span className="h-2 w-2 rounded-full bg-[#F04432]" />
              <span>02 — ACTIVE FOCUS</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#111111] leading-[1.12] tracking-[-0.02em]">
              Currently Growing,{' '}
              <span className="text-[#F04432]">Always Exploring.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#777777] leading-relaxed max-w-md">
              Five key snapshots of my experience, AI specialization, projects, academics, and
              certifications.
            </p>

            <div className="space-y-4 max-w-md pt-1">
              <div className="flex items-center gap-2 flex-wrap">
                {aboutSpotlightCards.map((card, idx) => (
                  <button
                    key={card.index}
                    type="button"
                    onClick={() => selectCard(idx)}
                    className={`h-9 min-w-9 rounded-lg border px-2.5 font-display text-xs font-bold transition-colors cursor-pointer ${
                      activeCard === idx
                        ? 'border-[#111111] bg-[#111111] text-[#FFFFFF]'
                        : 'border-[#D8D8D5] bg-[#FFFFFF] text-[#777777] hover:border-[#F04432] hover:text-[#111111]'
                    }`}
                    aria-label={`View card ${card.index}: ${card.category}`}
                    aria-pressed={activeCard === idx}
                  >
                    {card.index}
                  </button>
                ))}
                <span className="font-display text-xs font-bold text-[#F04432] pl-1">
                  {currentCard.index} / 0{aboutSpotlightCards.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => selectCard(activeCard - 1)}
                  aria-label="Previous card"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D8D8D5] bg-[#FFFFFF] text-[#111111] hover:border-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => selectCard(activeCard + 1)}
                  aria-label="Next card"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D8D8D5] bg-[#FFFFFF] text-[#111111] hover:border-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7" aria-live="polite">
            <div className="min-h-[380px] sm:min-h-[360px]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentCard.index}
                  custom={direction}
                  initial={{
                    opacity: 0,
                    y: shouldReduceMotion ? 0 : direction * 20,
                  }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{
                    opacity: 0,
                    y: shouldReduceMotion ? 0 : direction * -20,
                  }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-3xl border border-[#D8D8D5] bg-[#F5F5F3] p-7 sm:p-9 lg:p-10 space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D8D8D5] pb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F04432] text-[#FFFFFF]">
                        <CurrentCardIcon className="w-4 h-4" />
                      </span>
                      <span className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111]">
                        {currentCard.index} · {currentCard.badge}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-[#777777]">
                      {currentCard.category}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl lg:text-[26px] font-bold text-[#111111] leading-snug">
                    {currentCard.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
                    {currentCard.detail}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {currentCard.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#D8D8D5] bg-[#FFFFFF] px-3 py-1 text-[11px] font-medium text-[#111111]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-4 border-t border-[#D8D8D5]">
                    <span className="font-display text-[11px] font-bold tracking-[0.14em] text-[#777777]">
                      {currentCard.index} OF 0{aboutSpotlightCards.length}
                    </span>
                    <div className="w-28 sm:w-36 h-1.5 rounded-full bg-[#D8D8D5] overflow-hidden">
                      <div
                        style={{ width: `${((activeCard + 1) / aboutSpotlightCards.length) * 100}%` }}
                        className="h-full bg-[#F04432] transition-all duration-300"
                      />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.section>
      </div>
    </article>
  );
};

export default About;
