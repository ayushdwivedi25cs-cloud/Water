type Variants = Record<string, any>

// EcoPulse Branding Animations
export const ecoPulseAnimations = {
  containerGlow: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.6 },
  },
  pulseGlow: {
    animate: {
      boxShadow: [
        '0 0 20px rgba(0, 217, 255, 0.5)',
        '0 0 40px rgba(0, 217, 255, 0.8)',
        '0 0 20px rgba(0, 217, 255, 0.5)',
      ],
    },
    transition: { duration: 2, repeat: Infinity },
  },
  ecoPulseText: {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: {
      duration: 0.8,
      ease: 'easeOut',
      type: 'spring',
      stiffness: 100,
    },
  },
  ecoPulseLogo: {
    animate: {
      scale: [1, 1.05, 1],
      filter: [
        'drop-shadow(0 0 20px rgba(0, 217, 255, 0.5))',
        'drop-shadow(0 0 40px rgba(0, 217, 255, 0.8))',
        'drop-shadow(0 0 20px rgba(0, 217, 255, 0.5))',
      ],
    },
    transition: { duration: 2, repeat: Infinity },
  },
}

// Page Transitions
export const pageTransition: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
}

// Stagger Animations
export const staggerContainer: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

export const staggerItem: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

// Float Animation
export const floatAnimation: Variants = {
  animate: {
    y: [0, -10, 0],
    transition: { duration: 3, repeat: Infinity },
  },
}

// Shimmer Animation
export const shimmerAnimation: Variants = {
  animate: {
    backgroundPosition: ['200% 0', '-200% 0'],
    transition: { duration: 3, repeat: Infinity, ease: 'linear' },
  },
}

// Glow Effects
export const glowAnimation: Variants = {
  animate: {
    boxShadow: [
      '0 0 10px rgba(0, 217, 255, 0.3)',
      '0 0 30px rgba(0, 217, 255, 0.6)',
      '0 0 10px rgba(0, 217, 255, 0.3)',
    ],
  },
  transition: { duration: 2, repeat: Infinity },
}

// Scale & Fade
export const scaleInAnimation: Variants = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.6, ease: 'easeOut' },
}

// Slide In
export const slideInAnimation: Variants = {
  initial: { opacity: 0, x: -50 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6, ease: 'easeOut' },
}

// Slide Right
export const slideRightAnimation: Variants = {
  initial: { opacity: 0, x: 50 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6, ease: 'easeOut' },
}

// Rotate & Scale
export const rotateAnimation: Variants = {
  initial: { opacity: 0, rotate: -10, scale: 0.8 },
  animate: { opacity: 1, rotate: 0, scale: 1 },
  transition: { duration: 0.6, ease: 'easeOut' },
}

// Hover Effects
export const hoverScale = {
  whileHover: { scale: 1.05 },
  whileTap: { scale: 0.95 },
  transition: { type: 'spring', stiffness: 400, damping: 10 },
}

export const hoverGlow = {
  whileHover: {
    boxShadow: '0 0 40px rgba(0, 217, 255, 0.8)',
  },
}

// Chart Animations
export const chartAnimation: Variants = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay: 0.2 },
}

// Counter Animation
export const counterAnimation = {
  initial: 0,
  animate: (target: number) => ({
    value: target,
  }),
  transition: { duration: 2, ease: 'easeOut' },
}

// Skeleton Loading
export const skeletonShimmer: Variants = {
  animate: {
    backgroundPosition: ['200% 0', '-200% 0'],
  },
  transition: { duration: 2, repeat: Infinity, ease: 'linear' },
}

// Modal Animations
export const modalBackdrop: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.3 },
}

export const modalContent: Variants = {
  initial: { opacity: 0, scale: 0.9, y: 20 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.9, y: 20 },
  transition: { duration: 0.3, type: 'spring', stiffness: 300 },
}

// Scroll Reveal
export const scrollReveal: Variants = {
  initial: { opacity: 0, y: 50 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
  viewport: { once: true, margin: '-100px' },
}
