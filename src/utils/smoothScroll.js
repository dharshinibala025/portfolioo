let activeRafId = null;

/**
 * Cancels any currently running forced scroll animation.
 */
export const cancelForcedScroll = () => {
  if (activeRafId !== null) {
    cancelAnimationFrame(activeRafId);
    activeRafId = null;
  }
};

/**
 * Smooth easeInOutQuart curve for decisive, silky scrolling.
 */
const easeInOutQuart = (t) =>
  t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;

/**
 * Forces a smooth, eased scroll animation to a target vertical position.
 * Scales duration proportionally with distance for natural feel across short and long jumps.
 *
 * @param {number} targetY - Target scrollY coordinate in pixels.
 * @param {object} [options]
 * @param {number} [options.minDuration=550] - Minimum animation duration in ms.
 * @param {number} [options.maxDuration=1050] - Maximum animation duration in ms.
 * @param {() => void} [options.onComplete] - Called when the scroll finishes or is interrupted.
 */
export const forcedScrollToY = (
  targetY,
  { minDuration = 550, maxDuration = 1050, onComplete } = {}
) => {
  cancelForcedScroll();

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );
  const clampedTarget = Math.min(Math.max(0, targetY), maxScroll);
  const startY = window.scrollY;
  const distance = clampedTarget - startY;

  if (prefersReducedMotion || Math.abs(distance) < 4) {
    window.scrollTo({ top: clampedTarget, behavior: 'auto' });
    onComplete?.();
    return;
  }

  // Scale duration cleanly with travel distance
  const duration = Math.min(
    maxDuration,
    Math.max(minDuration, Math.abs(distance) * 0.42)
  );

  let startTime = null;
  let cancelled = false;

  const cleanup = () => {
    window.removeEventListener('wheel', handleUserInterrupt);
    window.removeEventListener('touchstart', handleUserInterrupt);
    window.removeEventListener('keydown', handleKeyInterrupt);
  };

  const handleUserInterrupt = () => {
    cancelled = true;
    cancelForcedScroll();
    cleanup();
    onComplete?.();
  };

  const handleKeyInterrupt = (e) => {
    if (
      ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(
        e.key
      )
    ) {
      handleUserInterrupt();
    }
  };

  window.addEventListener('wheel', handleUserInterrupt, { passive: true });
  window.addEventListener('touchstart', handleUserInterrupt, { passive: true });
  window.addEventListener('keydown', handleKeyInterrupt, { passive: true });

  const step = (timestamp) => {
    if (cancelled) return;
    if (startTime === null) startTime = timestamp;

    const elapsed = timestamp - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = easeInOutQuart(progress);

    window.scrollTo({ top: startY + distance * eased, behavior: 'auto' });

    if (progress < 1) {
      activeRafId = requestAnimationFrame(step);
    } else {
      activeRafId = null;
      cleanup();
      onComplete?.();
    }
  };

  activeRafId = requestAnimationFrame(step);
};

/**
 * Forces a smooth, eased scroll animation to a section element by ID,
 * accounting for the sticky navbar height.
 *
 * @param {string} id - DOM element id to scroll to.
 * @param {object} [options]
 * @param {number} [options.offset=84] - Top offset for the sticky navbar.
 * @param {() => void} [options.onComplete] - Called when scrolling finishes.
 */
export const forcedScrollToId = (id, { offset = 84, onComplete } = {}) => {
  const element = document.getElementById(id);
  if (!element) {
    onComplete?.();
    return false;
  }

  const targetY =
    element.getBoundingClientRect().top + window.scrollY - (id === 'home' ? 0 : offset);

  forcedScrollToY(targetY, { onComplete });
  return true;
};
