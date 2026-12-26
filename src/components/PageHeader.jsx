import { motion, useReducedMotion } from 'framer-motion';

const PageHeader = ({ eyebrow, title, description, trailing, centered = false }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`mb-8 mt-2 flex flex-col gap-3 ${centered ? 'text-center items-center' : 'lg:flex-row lg:items-end lg:justify-between'}`}
    >
      <div className={centered ? 'max-w-2xl mx-auto' : 'max-w-3xl'}>
        {eyebrow && (
          <div className="eyebrow-badge mb-4">
            <span className="h-2 w-2 rounded-full bg-[#F04432]" />
            <span>{eyebrow}</span>
          </div>
        )}
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111111] tracking-[-0.02em] leading-[1.1] uppercase">
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-sm sm:text-base text-[#777777] leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {trailing}
    </motion.div>
  );
};

export default PageHeader;
