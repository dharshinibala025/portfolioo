import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * OpeningCurtain
 * Plays once on initial page load / refresh:
 * 1. Clean #F5F5F3 off-white screen
 * 2. Thick #111111 horizontal line sweeps across the centre
 * 3. Line expands vertically into a full shutter, then splits open like a curtain
 *    to reveal the portfolio homepage underneath.
 */
const OpeningCurtain = ({ onRevealStart, onComplete }) => {
  const shouldReduceMotion = useReducedMotion();
  const [phase, setPhase] = useState('line'); // 'line' -> 'expand' -> 'open' -> 'done'

  useEffect(() => {
    if (shouldReduceMotion) {
      onRevealStart?.();
      onComplete?.();
      return;
    }

    const expandTimer = setTimeout(() => {
      setPhase('expand');
    }, 450);

    const openTimer = setTimeout(() => {
      setPhase('open');
      onRevealStart?.();
    }, 880);

    const doneTimer = setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 1580);

    return () => {
      clearTimeout(expandTimer);
      clearTimeout(openTimer);
      clearTimeout(doneTimer);
    };
  }, [shouldReduceMotion, onRevealStart, onComplete]);

  if (shouldReduceMotion || phase === 'done') {
    return null;
  }

  const isExpandedOrOpen = phase === 'expand' || phase === 'open';
  const isOpen = phase === 'open';

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[100] pointer-events-none overflow-hidden"
    >
      {/* Initial clean off-white cover (fades out once the black shutter covers the screen) */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: isOpen ? 0 : 1 }}
        transition={{ duration: 0.15, ease: 'linear' }}
        className="absolute inset-0 bg-[#F5F5F3]"
      />

      {/* Top shutter half: starts as half of the centre black line, expands up to 50vh, then slides off-screen */}
      <motion.div
        initial={{ scaleX: 0, height: '3px', y: '0%' }}
        animate={{
          scaleX: 1,
          height: isExpandedOrOpen ? '50vh' : '3px',
          y: isOpen ? '-100%' : '0%',
        }}
        transition={{
          scaleX: { duration: 0.42, ease: [0.65, 0, 0.35, 1] },
          height: { duration: 0.38, ease: [0.76, 0, 0.24, 1] },
          y: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
        }}
        style={{ originX: 0 }}
        className="absolute bottom-1/2 left-0 right-0 bg-[#111111] will-change-transform"
      />

      {/* Bottom shutter half: starts as half of the centre black line, expands down to 50vh, then slides off-screen */}
      <motion.div
        initial={{ scaleX: 0, height: '3px', y: '0%' }}
        animate={{
          scaleX: 1,
          height: isExpandedOrOpen ? '50vh' : '3px',
          y: isOpen ? '100%' : '0%',
        }}
        transition={{
          scaleX: { duration: 0.42, ease: [0.65, 0, 0.35, 1] },
          height: { duration: 0.38, ease: [0.76, 0, 0.24, 1] },
          y: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
        }}
        style={{ originX: 0 }}
        className="absolute top-1/2 left-0 right-0 bg-[#111111] will-change-transform"
      />
    </div>
  );
};

export default OpeningCurtain;
