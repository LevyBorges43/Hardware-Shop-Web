import type { Transition, Variants } from 'framer-motion';

/**
 * Motion tokens aligned directly with Hardware Shop DESIGN.md:
 * - state-change: 120ms ease-out
 * - surface-enter: 200ms cubic-bezier(0.2, 0, 0, 1)
 * - surface-exit: 150ms cubic-bezier(0.3, 0, 1, 1)
 *
 * Strictly animates GPU-composited transform and opacity properties.
 */
export const MOTION_EASE = {
  stateChange: 'easeOut' as const,
  surfaceEnter: [0.2, 0, 0, 1] as const,
  surfaceExit: [0.3, 0, 1, 1] as const,
};

export const MOTION_DURATION = {
  stateChange: 0.12,
  surfaceEnter: 0.2,
  surfaceExit: 0.15,
};

export const MOTION_TRANSITION: Record<'stateChange' | 'surfaceEnter' | 'surfaceExit' | 'layout', Transition> = {
  stateChange: {
    duration: MOTION_DURATION.stateChange,
    ease: MOTION_EASE.stateChange,
  },
  surfaceEnter: {
    duration: MOTION_DURATION.surfaceEnter,
    ease: MOTION_EASE.surfaceEnter,
  },
  surfaceExit: {
    duration: MOTION_DURATION.surfaceExit,
    ease: MOTION_EASE.surfaceExit,
  },
  layout: {
    duration: MOTION_DURATION.surfaceEnter,
    ease: MOTION_EASE.surfaceEnter,
  },
};

export const surfaceVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: MOTION_TRANSITION.surfaceEnter,
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: MOTION_TRANSITION.surfaceExit,
  },
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.02,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: MOTION_TRANSITION.surfaceEnter,
  },
  exit: {
    opacity: 0,
    y: -4,
    transition: MOTION_TRANSITION.surfaceExit,
  },
};

export const chatMessageVariants = {
  user: {
    hidden: { opacity: 0, x: 14, y: 6, scale: 0.98 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: MOTION_TRANSITION.surfaceEnter,
    },
    exit: {
      opacity: 0,
      y: -4,
      transition: MOTION_TRANSITION.surfaceExit,
    },
  } satisfies Variants,
  assistant: {
    hidden: { opacity: 0, x: -12, y: 8, scale: 0.99 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: MOTION_TRANSITION.surfaceEnter,
    },
    exit: {
      opacity: 0,
      y: -4,
      transition: MOTION_TRANSITION.surfaceExit,
    },
  } satisfies Variants,
};

export const tabPanelVariants: Variants = {
  hidden: { opacity: 0, y: 6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: MOTION_TRANSITION.surfaceEnter,
  },
  exit: {
    opacity: 0,
    y: -4,
    transition: MOTION_TRANSITION.surfaceExit,
  },
};
