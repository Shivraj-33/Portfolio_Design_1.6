import type { Transition, Variants } from 'motion/react';

/**
 * Centralized Editorial Motion Language
 * Curve: crisp deceleration settling without bounce ([0.16, 1, 0.3, 1])
 * Properties: compositor-only (transform, opacity, clip-path)
 */

export const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export const DURATION = {
  micro: 0.16,
  fast: 0.22,
  base: 0.38,
  slow: 0.55,
  line: 0.7,
} as const;

export const SPRING = {
  nav: { type: 'spring', stiffness: 420, damping: 32 } as Transition,
  tab: { type: 'spring', stiffness: 400, damping: 30 } as Transition,
  gentle: { type: 'spring', stiffness: 260, damping: 28 } as Transition,
  progress: { stiffness: 180, damping: 28, restDelta: 0.001 },
} as const;

export const VIEWPORT_ONCE = {
  default: { once: true, amount: 0.15 } as const,
  early: { once: true, amount: 0.08 } as const,
  tight: { once: true, amount: 0.25 } as const,
} as const;

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: { duration: DURATION.base, delay, ease: EASE_EDITORIAL },
  }),
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.base, delay, ease: EASE_EDITORIAL },
  }),
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -10 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.fast, delay, ease: EASE_EDITORIAL },
  }),
};

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: 16 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: DURATION.base, delay, ease: EASE_EDITORIAL },
  }),
};

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: -16 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: DURATION.base, delay, ease: EASE_EDITORIAL },
  }),
};

export const scaleReveal: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: DURATION.base, delay, ease: EASE_EDITORIAL },
  }),
};

export const textMaskLine: Variants = {
  hidden: { y: '105%', opacity: 0.01 },
  visible: (delay = 0) => ({
    y: '0%',
    opacity: 1,
    transition: { duration: DURATION.slow, delay, ease: EASE_EDITORIAL },
  }),
};

export const imageClipReveal: Variants = {
  hidden: { clipPath: 'inset(6% 0% 0% 0%)', opacity: 0.75 },
  visible: (delay = 0) => ({
    clipPath: 'inset(0% 0% 0% 0%)',
    opacity: 1,
    transition: { duration: DURATION.slow, delay, ease: EASE_EDITORIAL },
  }),
};

export const lineDrawX: Variants = {
  hidden: { scaleX: 0 },
  visible: (delay = 0) => ({
    scaleX: 1,
    transition: { duration: DURATION.line, delay, ease: EASE_EDITORIAL },
  }),
};

export const lineDrawY: Variants = {
  hidden: { scaleY: 0 },
  visible: (delay = 0) => ({
    scaleY: 1,
    transition: { duration: DURATION.line, delay, ease: EASE_EDITORIAL },
  }),
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: (stagger = 0.06) => ({
    transition: {
      staggerChildren: stagger,
    },
  }),
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.base, ease: EASE_EDITORIAL },
  },
};

export const modalBackdrop: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.16 } },
};

export const modalPanel: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.26, ease: EASE_EDITORIAL },
  },
  exit: {
    opacity: 0,
    y: 10,
    scale: 0.985,
    transition: { duration: 0.18, ease: EASE_EDITORIAL },
  },
};

export const drawerPanel: Variants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: { duration: 0.32, ease: EASE_EDITORIAL },
  },
  exit: {
    x: '100%',
    transition: { duration: 0.24, ease: EASE_EDITORIAL },
  },
};
