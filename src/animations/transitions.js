// Page transition configurations for AnimatePresence

export const pageTransitionFade = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.4, ease: 'easeInOut' },
};

export const pageTransitionSlide = {
  initial: { opacity: 0, x: 60 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -60 },
  transition: { duration: 0.5, ease: [0.6, -0.05, 0.01, 0.99] },
};

export const pageTransitionScale = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.96 },
  transition: { duration: 0.5, ease: [0.6, -0.05, 0.01, 0.99] },
};

export const pageTransitionCurtain = {
  initial: { clipPath: 'inset(0 0 100% 0)' },
  animate: { clipPath: 'inset(0 0 0% 0)' },
  exit: { clipPath: 'inset(0 0 100% 0)' },
  transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
};

// Default page transition used across pages
export const defaultPageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.5, ease: [0.6, -0.05, 0.01, 0.99] },
};
