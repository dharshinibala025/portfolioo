import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Send } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { socials } from '../data/content';
import GsapReveal from '../components/GsapReveal';

const Contact = () => {
  const shouldReduceMotion = useReducedMotion();
  const formRef = useRef(null);
  const [isSending, setIsSending] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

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

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(
        () => {
          setIsSubmitted(true);
          setIsSending(false);
          setFormData({ name: '', email: '', subject: '', message: '' });
        },
        (error) => {
          console.error(error?.text || error);
          setErrorMessage('Could not send your message right now. Please try again or email directly.');
          setIsSending(false);
        }
      );
  };

  return (
    <section className="relative">
      <GsapReveal>
        <div className="grid items-stretch gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col">
            <div className="relative flex flex-1 flex-col justify-between border-b-[3px] border-[#F04432] bg-[#FFFFFF] px-8 py-10 sm:px-11 sm:py-12 lg:px-12 lg:py-14">
              <div>
                <div className="mb-7 flex items-center gap-3" aria-hidden="true">
                  <span className="h-3 w-3 rotate-45 bg-[#F04432]" />
                  <span className="h-px w-12 bg-[#F04432]" />
                </div>

                <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight text-[#111111] sm:text-6xl xl:text-7xl">
                  Contact Me.
                </h1>

                <p className="mt-7 max-w-md text-sm leading-relaxed text-[#777777] sm:text-base">
                  I'd love to hear from you! Whether you have a project idea, an opportunity, or
                  just want to connect, feel free to send me a message.
                </p>

                <p className="mt-4 max-w-md font-display text-sm font-semibold leading-relaxed text-[#111111] sm:text-base">
                  Let's connect and create something meaningful.
                </p>
              </div>

              <div className="mt-10 flex items-end justify-between gap-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#777777]">
                  Follow Along
                </span>
                <svg
                  width="58"
                  height="58"
                  viewBox="0 0 58 58"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <path
                    d="M6 8C22 10 42 18 46 40"
                    stroke="#F04432"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M38 35L46 43L52 34"
                    stroke="#F04432"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 px-1 pt-6">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#111111] transition-colors hover:text-[#F04432]"
                  >
                    <Icon size={16} />
                    <span>{social.label}</span>
                    <ArrowUpRight
                      size={12}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="bg-[#080808] px-8 py-10 sm:px-11 sm:py-12 lg:px-14 lg:py-14">
            <div className="mb-9 flex items-center gap-3" aria-hidden="true">
              <span className="h-px w-8 bg-[#F04432]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFFFFF]/60">
                Say Hello
              </span>
            </div>

            <h2 className="font-display text-3xl font-bold tracking-tight text-[#FFFFFF] sm:text-4xl">
              Send Me A Message
            </h2>

            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  key="success"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
                  className="py-16 text-center space-y-3"
                >
                  <div className="mx-auto inline-flex h-12 w-12 items-center justify-center border border-[#F04432] text-[#F04432]">
                    <Check size={24} />
                  </div>
                  <h4 className="font-display text-xl font-bold text-[#FFFFFF]">Message Sent</h4>
                  <p className="mx-auto max-w-xs text-xs leading-relaxed text-[#FFFFFF]/60">
                    Thank you. Your message has been received and Dharshini will get back to you
                    soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="mt-2 text-xs font-semibold text-[#F04432] hover:underline cursor-pointer"
                  >
                    Send another message →
                  </button>
                </motion.div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="mt-8 space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2.5 block text-xs font-semibold tracking-wide text-[#FFFFFF]"
                      >
                        First Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your first name"
                        className="contact-input"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2.5 block text-xs font-semibold tracking-wide text-[#FFFFFF]"
                      >
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        className="contact-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-2.5 block text-xs font-semibold tracking-wide text-[#FFFFFF]"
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
                      placeholder="What would you like to talk about?"
                      className="contact-input"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2.5 block text-xs font-semibold tracking-wide text-[#FFFFFF]"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project, opportunity, or idea..."
                      className="contact-input resize-none"
                    />
                  </div>

                  {errorMessage && (
                    <p
                      role="alert"
                      className="border border-[#F04432] px-4 py-3 text-xs font-medium text-[#F04432]"
                    >
                      {errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSending}
                    className="inline-flex w-full items-center justify-center gap-2.5 bg-[#F04432] px-6 py-4 text-sm font-semibold text-[#FFFFFF] transition-colors duration-200 hover:bg-[#FFFFFF] hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F04432] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] disabled:opacity-50 cursor-pointer"
                  >
                    <span>{isSending ? 'Sending Message...' : 'Send Message'}</span>
                    {!isSending && <Send size={15} />}
                  </button>
                </form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </GsapReveal>
    </section>
  );
};

export default Contact;
