import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Loader2, Mail, Send } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { personalInfo, socials } from '../data/content';

const Contact = () => {
  const shouldReduceMotion = useReducedMotion();
  const formRef = useRef(null);
  const [isSending, setIsSending] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (errorMessage) setErrorMessage('');
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');
    setIsSending(true);

    const SERVICE_ID = 'service_vxmn8w7';
    const TEMPLATE_ID = 'template_vhf5fu4';
    const PUBLIC_KEY = 'J2NqGKE7aoCuap0Ru';

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY).then(
      () => {
        setIsSubmitted(true);
        setIsSending(false);
        setFormData({ name: '', email: '', subject: '', message: '' });
      },
      (error) => {
        console.error(error?.text || error);
        setErrorMessage(
          'Could not send your message right now. Please try again or email directly.'
        );
        setIsSending(false);
      }
    );
  };

  const ease = [0.22, 1, 0.36, 1];

  const fieldVariants = {
    hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        delay: shouldReduceMotion ? 0 : 0.28 + index * 0.07,
        ease,
      },
    }),
  };

  return (
    <section
      aria-label="Contact"
      className="flex min-h-[calc(100vh-220px)] w-full items-center justify-center py-2 sm:py-4"
    >
      <div className="mx-auto flex w-full max-w-[960px] flex-col items-stretch md:flex-row md:items-center">
        {/* Left introduction panel + social links */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: -32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease }}
          className="relative z-10 w-full md:w-[40%] md:-mr-8 lg:-mr-12 shrink-0"
        >
          <div className="relative rounded-[4px] border border-[#111111]/10 border-b-[3px] border-b-[#F04432] bg-[#FFFFFF] p-7 sm:p-8 lg:p-9 shadow-[0_14px_34px_-20px_rgba(17,17,17,0.22)]">
            {/* Subtle rotating coral geometric element */}
            <motion.span
              aria-hidden="true"
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 18, repeat: Infinity, ease: 'linear' }
              }
              className="pointer-events-none absolute right-6 top-6 block h-4 w-4 border-2 border-[#F04432]"
            />

            <h1 className="font-display pr-6 text-3xl font-bold leading-[1.15] tracking-tight text-[#111111] sm:text-[34px] lg:text-[38px]">
              Contact{' '}
              <span className="inline-block rounded-[2px] bg-[#F04432]/15 px-1.5 pb-0.5 text-[#111111]">
                Me.
              </span>
            </h1>

            {/* Smooth animated underline */}
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.55, delay: 0.25, ease }}
              className="mt-3 h-[2px] w-14 origin-left bg-[#F04432]"
            />

            <p className="mt-4 text-sm leading-relaxed text-[#666666] sm:text-[15px]">
              Have a project, opportunity, or idea? I&apos;d love to hear from you.
            </p>

            {/* Minimal email row */}
            <div className="mt-5 border-t border-[#111111]/10 pt-4">
              <a
                href={`mailto:${personalInfo.email}`}
                className="group inline-flex max-w-full items-center gap-2.5 text-sm font-medium text-[#111111] transition-colors duration-200 hover:text-[#F04432]"
              >
                <Mail
                  size={16}
                  strokeWidth={1.8}
                  className="shrink-0 text-[#F04432]"
                  aria-hidden="true"
                />
                <span className="truncate">{personalInfo.email}</span>
              </a>
            </div>
          </div>

          {/* Social links directly below the intro panel with animated curved arrow */}
          <div className="mt-4 flex items-center gap-3 px-1">
            <svg
              width="34"
              height="24"
              viewBox="0 0 34 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0 -mt-1"
            >
              <motion.path
                d="M3 2C4 11 12 16 29 16"
                stroke="#F04432"
                strokeWidth="1.6"
                strokeLinecap="round"
                initial={shouldReduceMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, delay: 0.45, ease }}
              />
              <motion.path
                d="M24 11L30 16L24 21"
                stroke="#F04432"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={shouldReduceMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.35, delay: 0.95, ease }}
              />
            </svg>

            <div className="flex items-center gap-2.5">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#111111]/15 bg-[#FFFFFF] text-[#111111] transition-colors duration-200 hover:border-[#F04432] hover:bg-[#F04432] hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F04432] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F5F3]"
                  >
                    <Icon size={17} />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right black contact form panel */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease }}
          className="relative mt-6 w-full rounded-[4px] bg-[#111111] px-6 py-8 sm:px-8 sm:py-9 md:mt-0 md:flex-1 md:pl-14 md:pr-9 lg:pl-20 lg:pr-11 lg:py-10"
        >
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#FFFFFF] sm:text-[26px]">
            Send Me a Message
          </h2>

          <AnimatePresence mode="wait">
            {isSubmitted ? (
              <motion.div
                key="success"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
                className="flex flex-col items-start py-12"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-[#F04432] text-[#F04432]">
                  <Check size={22} />
                </div>
                <h3 className="font-display text-xl font-bold text-[#FFFFFF]">
                  Message Sent
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#FFFFFF]/70">
                  Thank you for reaching out. Your message has been received and I will get back to you soon.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="mt-5 text-xs font-semibold text-[#F04432] transition-colors hover:text-[#FFFFFF] hover:underline cursor-pointer"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                ref={formRef}
                onSubmit={handleSubmit}
                initial="hidden"
                animate="visible"
                className="mt-6 space-y-4"
              >
                <motion.div
                  custom={0}
                  variants={fieldVariants}
                  className="grid gap-4 sm:grid-cols-2"
                >
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-[13px] font-medium text-[#FFFFFF]"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="contact-input h-[48px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-[13px] font-medium text-[#FFFFFF]"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="contact-input h-[48px]"
                    />
                  </div>
                </motion.div>

                <motion.div custom={1} variants={fieldVariants}>
                  <label
                    htmlFor="subject"
                    className="mb-1.5 block text-[13px] font-medium text-[#FFFFFF]"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is this about?"
                    className="contact-input h-[48px]"
                  />
                </motion.div>

                <motion.div custom={2} variants={fieldVariants}>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-[13px] font-medium text-[#FFFFFF]"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className="contact-input h-[130px] resize-none py-3"
                  />
                </motion.div>

                {errorMessage && (
                  <p
                    role="alert"
                    className="rounded-[3px] border border-[#F04432] bg-[#F04432]/10 px-3.5 py-2.5 text-xs leading-relaxed text-[#FFFFFF]"
                  >
                    {errorMessage}{' '}
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="font-semibold text-[#F04432] underline underline-offset-2 hover:text-[#FFFFFF]"
                    >
                      {personalInfo.email}
                    </a>
                  </p>
                )}

                <motion.div custom={3} variants={fieldVariants} className="pt-1">
                  <button
                    type="submit"
                    disabled={isSending}
                    className="group inline-flex h-[46px] items-center justify-center gap-2 rounded-[3px] bg-[#F04432] px-6 text-sm font-semibold text-[#FFFFFF] transition-colors duration-200 hover:bg-[#FFFFFF] hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F04432] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                  >
                    {isSending ? (
                      <>
                        <Loader2 size={15} className="animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send
                          size={15}
                          className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </>
                    )}
                  </button>
                </motion.div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
