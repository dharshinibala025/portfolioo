import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Award, X, ZoomIn } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import GsapReveal from '../components/GsapReveal';
import { certificates } from '../data/content';

const Certificates = () => {
  const shouldReduceMotion = useReducedMotion();
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selected]);

  return (
    <section className="py-8">
      <GsapReveal>
        <PageHeader
          eyebrow="Recognitions"
          title="Certificates"
          description="Completed recognized technical certifications that validate my skills in programming, AI workflows, and IoT."
        />
      </GsapReveal>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        {certificates.map((cert, index) => (
          <motion.article
            key={cert.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="group rounded-2xl border border-[#D8D8D5] bg-[#FFFFFF] overflow-hidden transition-colors hover:border-[#F04432]"
          >
            <button
              type="button"
              onClick={() => setSelected(cert)}
              className="relative block w-full aspect-[16/10] overflow-hidden bg-[#F5F5F3] cursor-pointer"
              aria-label={`Preview ${cert.title}`}
            >
              <img
                src={cert.image}
                alt={cert.title}
                className="h-full w-full object-cover grayscale transition-all duration-300 group-hover:scale-[1.02] group-hover:grayscale-0"
              />
              <span className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#111111] text-[#FFFFFF] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <ZoomIn size={16} />
              </span>
            </button>

            <div className="p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#F04432] px-3 py-1 text-[11px] font-bold text-[#FFFFFF]">
                  {cert.year}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#777777]">
                  <Award className="w-3.5 h-3.5 text-[#F04432]" />
                  {cert.issuedBy}
                </span>
              </div>
              <h3 className="font-display text-base font-bold text-[#111111] leading-snug">
                {cert.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#777777] leading-relaxed">
                {cert.description}
              </p>
            </div>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#111111]/85 p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <motion.div
              initial={shouldReduceMotion ? false : { scale: 0.96, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={shouldReduceMotion ? false : { scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-2xl border border-[#D8D8D5] bg-[#FFFFFF] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#111111] text-[#FFFFFF] hover:bg-[#F04432] transition-colors cursor-pointer"
                aria-label="Close preview"
              >
                <X size={18} />
              </button>
              <img
                src={selected.image}
                alt={selected.title}
                className="max-h-[70vh] w-full object-contain bg-[#F5F5F3]"
              />
              <div className="p-5 sm:p-6 border-t border-[#D8D8D5] space-y-1.5">
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-[#F04432] px-2.5 py-0.5 text-[11px] font-bold text-[#FFFFFF]">
                    {selected.year}
                  </span>
                  <span className="text-xs font-medium text-[#777777]">{selected.issuedBy}</span>
                </div>
                <h3 className="font-display text-base sm:text-lg font-bold text-[#111111]">
                  {selected.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;
