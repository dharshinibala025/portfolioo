import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  certificates,
  hobbies,
  internship,
  journeyMoments,
} from '../data/content';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%';

/**
 * Subtle text-scramble effect used once on initial reveal of "CODE".
 */
const ScrambleWord = ({ text, trigger, reducedMotion }) => {
  const [displayText, setDisplayText] = useState(text);
  const hasRunRef = useRef(false);

  useEffect(() => {
    if (!trigger || reducedMotion || hasRunRef.current) {
      setDisplayText(text);
      return;
    }

    hasRunRef.current = true;
    let frame = 0;
    const totalFrames = 18;

    const interval = setInterval(() => {
      frame += 1;
      const resolvedCount = Math.floor((frame / totalFrames) * text.length);

      const next = text
        .split('')
        .map((char, idx) => {
          if (idx < resolvedCount) return text[idx];
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join('');

      setDisplayText(next);

      if (frame >= totalFrames) {
        clearInterval(interval);
        setDisplayText(text);
      }
    }, 36);

    return () => clearInterval(interval);
  }, [trigger, text, reducedMotion]);

  return <span>{displayText}</span>;
};

/**
 * Reliable masked line reveal driven by parent visibility state
 * (avoids placing whileInView on clipped/translated children).
 */
const MaskedLine = ({
  children,
  show,
  delay = 0,
  reducedMotion,
  className = '',
}) => (
  <span className={`block overflow-hidden py-[0.06em] -my-[0.06em] ${className}`}>
    <motion.span
      className="block"
      initial={reducedMotion ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
      animate={show ? { y: '0%', opacity: 1 } : undefined}
      transition={{ duration: 0.62, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.span>
  </span>
);

const accordionSections = [
  {
    id: 'education',
    title: 'Education',
    items: [...journeyMoments].reverse().map((edu) => ({
      heading: edu.title,
      meta: edu.year,
      sub: edu.description,
      detail: edu.highlight,
    })),
  },
  {
    id: 'experience',
    title: 'Experience',
    items: [
      {
        heading: internship.role,
        meta: internship.duration,
        sub: internship.company,
        detail: internship.description,
        bullets: internship.highlights,
      },
    ],
  },
  {
    id: 'certifications',
    title: 'Certifications',
    items: certificates.map((cert) => ({
      heading: cert.title,
      meta: cert.year,
      sub: cert.issuedBy,
      detail: cert.description,
    })),
  },
  {
    id: 'interests',
    title: 'Interests',
    items: hobbies.map((hobby) => ({
      heading: hobby.name,
      sub: hobby.description,
    })),
  },
];

const About = () => {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const leftTextRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(0);
  const [fallbackVisible, setFallbackVisible] = useState(false);

  // Observe the UNCLIPPED parent containers so IntersectionObserver always triggers reliably
  const headingInView = useInView(headingRef, { once: true, amount: 'some' });
  const leftInView = useInView(leftTextRef, { once: true, amount: 'some' });

  // Safety fallback: ensure text is always visible even if observer misses on an edge-case browser/jump
  useEffect(() => {
    const timer = setTimeout(() => {
      setFallbackVisible(true);
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  const showHeading = Boolean(shouldReduceMotion || headingInView || fallbackVisible);
  const showLeft = Boolean(shouldReduceMotion || leftInView || fallbackVisible);

  // Gentle scroll parallax for the left kinetic typography on desktop
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const typographyParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [14, -14]
  );

  const toggleSection = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  const ease = [0.22, 1, 0.36, 1];

  return (
    <article
      ref={sectionRef}
      className="relative w-full overflow-x-clip bg-[#F5F5F3] text-[#111111] border-y border-[#D8D8D5]"
    >
      <div className="section-shell py-16 lg:py-24">
        {/* Main Kinetic Heading */}
        <div ref={headingRef} className="pb-6 sm:pb-8">
          <h1 className="font-display text-[clamp(2.4rem,6.8vw,5.4rem)] font-bold uppercase leading-[1.02] tracking-[-0.03em] text-[#111111]">
            <span className="inline-flex flex-wrap items-baseline gap-x-[0.26em]">
              <span className="inline-block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="inline-block"
                  initial={shouldReduceMotion ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
                  animate={showHeading ? { y: '0%', opacity: 1 } : undefined}
                  transition={{ duration: 0.6, delay: 0.02, ease }}
                >
                  BEHIND
                </motion.span>
              </span>

              <span className="inline-block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="inline-block"
                  initial={shouldReduceMotion ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
                  animate={showHeading ? { y: '0%', opacity: 1 } : undefined}
                  transition={{ duration: 0.6, delay: 0.14, ease }}
                >
                  THE
                </motion.span>
              </span>

              <span className="inline-block overflow-hidden pb-[0.06em] text-[#F04432]">
                <motion.span
                  className="inline-block"
                  initial={shouldReduceMotion ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
                  animate={showHeading ? { y: '0%', opacity: 1 } : undefined}
                  transition={{ duration: 0.6, delay: 0.26, ease }}
                >
                  <ScrambleWord
                    text="CODE"
                    trigger={showHeading}
                    reducedMotion={shouldReduceMotion}
                  />
                  .
                </motion.span>
              </span>
            </span>
          </h1>

          {/* Thin animated horizontal divider */}
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
            animate={showHeading ? { scaleX: 1 } : undefined}
            transition={{ duration: 0.75, delay: 0.3, ease }}
            className="mt-6 h-[1px] w-full origin-left bg-[#111111]"
          />
        </div>

        {/* Two-column balanced layout */}
        <div className="mt-8 grid grid-cols-1 items-start gap-12 lg:mt-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left: Kinetic typography introduction */}
          <motion.div
            ref={leftTextRef}
            style={{ y: typographyParallaxY }}
            className="relative lg:col-span-5"
          >
            <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#666666]">
              <MaskedLine
                show={showLeft}
                delay={0.08}
                reducedMotion={shouldReduceMotion}
              >
                HELLO, I&apos;M DHARSHINI.
              </MaskedLine>
            </p>

            <div className="mt-4 font-display text-[clamp(2rem,4vw,3.35rem)] font-bold uppercase leading-[1.06] tracking-[-0.025em] text-[#111111]">
              <MaskedLine
                show={showLeft}
                delay={0.16}
                reducedMotion={shouldReduceMotion}
              >
                I THINK.
              </MaskedLine>
              <MaskedLine
                show={showLeft}
                delay={0.26}
                reducedMotion={shouldReduceMotion}
              >
                I CREATE.
              </MaskedLine>
              <MaskedLine
                show={showLeft}
                delay={0.36}
                reducedMotion={shouldReduceMotion}
              >
                <span className="text-[#F04432]">I INNOVATE.</span>
              </MaskedLine>
            </div>

            {/* Concise personal introduction with black-to-coral keyword transitions */}
            <motion.p
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              animate={showLeft ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.6, delay: 0.42, ease }}
              className="mt-7 max-w-md text-sm leading-[1.75] text-[#666666] sm:text-[15px]"
            >
              I&apos;m a{' '}
              <motion.span
                initial={shouldReduceMotion ? undefined : { color: '#111111' }}
                animate={showLeft && !shouldReduceMotion ? { color: '#F04432' } : undefined}
                transition={{ duration: 0.8, delay: 0.65 }}
                className="font-semibold text-[#111111]"
              >
                B.E. Computer Science
              </motion.span>{' '}
              student at K.S.R. College of Engineering (8.15 CGPA) and a former{' '}
              <motion.span
                initial={shouldReduceMotion ? undefined : { color: '#111111' }}
                animate={showLeft && !shouldReduceMotion ? { color: '#F04432' } : undefined}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="font-semibold text-[#111111]"
              >
                Backend Developer Intern
              </motion.span>{' '}
              at Touchmark Descience Pvt. Ltd. I specialize in building RESTful systems with
              Node.js, Express.js, and MongoDB while exploring{' '}
              <motion.span
                initial={shouldReduceMotion ? undefined : { color: '#111111' }}
                animate={showLeft && !shouldReduceMotion ? { color: '#F04432' } : undefined}
                transition={{ duration: 0.8, delay: 0.95 }}
                className="font-semibold text-[#111111]"
              >
                Generative AI &amp; Prompt Engineering
              </motion.span>
              .
            </motion.p>
          </motion.div>

          {/* Right: Clean editorial interactive accordion (no numbers, no cards) */}
          <div className="lg:col-span-7">
            <div className="border-t border-[#D8D8D5]">
              {accordionSections.map((section, idx) => {
                const isOpen = openIndex === idx;
                const panelId = `about-panel-${section.id}`;
                const headerId = `about-header-${section.id}`;

                return (
                  <div
                    key={section.id}
                    className="group relative border-b border-[#D8D8D5]"
                  >
                    <button
                      id={headerId}
                      type="button"
                      onClick={() => toggleSection(idx)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="relative flex w-full items-center justify-between gap-4 py-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F04432] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F5F3] cursor-pointer"
                    >
                      <span
                        className={`font-display text-2xl font-bold tracking-tight transition-transform duration-300 ease-out sm:text-3xl ${
                          isOpen
                            ? 'text-[#F04432]'
                            : 'text-[#111111] group-hover:translate-x-2'
                        }`}
                      >
                        {section.title}
                      </span>

                      {/* Animated coral plus-to-minus icon */}
                      <span
                        aria-hidden="true"
                        className="relative flex h-6 w-6 shrink-0 items-center justify-center"
                      >
                        <span className="block h-[2px] w-5 bg-[#F04432]" />
                        <motion.span
                          animate={{
                            rotate: isOpen ? 90 : 0,
                            opacity: isOpen ? 0 : 1,
                            scaleY: isOpen ? 0 : 1,
                          }}
                          transition={{
                            duration: shouldReduceMotion ? 0 : 0.25,
                            ease,
                          }}
                          className="absolute block h-5 w-[2px] bg-[#F04432]"
                        />
                      </span>

                      {/* Subtle coral underline on hover */}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-full origin-left bg-[#F04432] transition-transform duration-300 ease-out ${
                          isOpen
                            ? 'scale-x-100'
                            : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={headerId}
                          initial={
                            shouldReduceMotion
                              ? { opacity: 1, height: 'auto' }
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={
                            shouldReduceMotion
                              ? { opacity: 0, height: 0 }
                              : { opacity: 0, height: 0 }
                          }
                          transition={{ duration: 0.38, ease }}
                          className="overflow-hidden"
                        >
                          <div className="pb-7 pt-1 space-y-5">
                            {section.items.map((item, itemIdx) => (
                              <motion.div
                                key={`${section.id}-${item.heading}`}
                                initial={
                                  shouldReduceMotion
                                    ? false
                                    : { opacity: 0, y: 10 }
                                }
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                  duration: 0.32,
                                  delay: shouldReduceMotion ? 0 : 0.06 * itemIdx,
                                  ease,
                                }}
                                className={
                                  itemIdx > 0
                                    ? 'border-t border-[#D8D8D5]/70 pt-4'
                                    : ''
                                }
                              >
                                <div className="flex flex-wrap items-baseline justify-between gap-2">
                                  <h3 className="font-display text-base font-bold text-[#111111] sm:text-lg">
                                    {item.heading}
                                  </h3>
                                  {item.meta && (
                                    <span className="text-xs font-semibold text-[#F04432]">
                                      {item.meta}
                                    </span>
                                  )}
                                </div>

                                {item.sub && (
                                  <p className="mt-0.5 text-sm font-medium text-[#111111]/80">
                                    {item.sub}
                                  </p>
                                )}

                                {item.detail && (
                                  <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#666666]">
                                    {item.detail}
                                  </p>
                                )}

                                {item.bullets && (
                                  <ul className="mt-3 space-y-1.5">
                                    {item.bullets.map((bullet) => (
                                      <li
                                        key={bullet}
                                        className="flex items-start gap-2.5 text-sm text-[#666666]"
                                      >
                                        <span
                                          aria-hidden="true"
                                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F04432]"
                                        />
                                        <span>{bullet}</span>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </motion.div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default About;
