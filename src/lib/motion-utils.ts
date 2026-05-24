import type { Variants, Transition } from "framer-motion"

// ─── Shared Transitions ─────────────────────────────────────────────
export const springBounce: Transition = {
  type: "spring",
  stiffness: 100,
  damping: 12,
  mass: 0.8,
}

export const springSmooth: Transition = {
  type: "spring",
  stiffness: 80,
  damping: 20,
  mass: 1,
}

export const springSnappy: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 25,
}

// ─── Fade / Slide Variants ──────────────────────────────────────────
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { ...springSmooth, delay },
  }),
}

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -30 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { ...springSmooth, delay },
  }),
}

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    x: 0,
    transition: { ...springSmooth, delay },
  }),
}

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    x: 0,
    transition: { ...springSmooth, delay },
  }),
}

export const fadeScale: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { ...springBounce, delay },
  }),
}

// ─── Staggered Container ────────────────────────────────────────────
export const staggerContainer: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
}

export const staggerContainerSlow: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
}

// ─── Stagger Child ──────────────────────────────────────────────────
export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: springSmooth,
  },
}

export const staggerChildScale: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: springBounce,
  },
}

// ─── Word-by-Word Text Reveal ───────────────────────────────────────
export const wordRevealContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.3,
    },
  },
}

export const wordRevealChild: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 14,
    },
  },
}

// ─── Draw Line (for timeline / connectors) ──────────────────────────
export const drawLine: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 1.5, ease: "easeInOut" },
      opacity: { duration: 0.3 },
    },
  },
}

// ─── 3D Tilt Utility ────────────────────────────────────────────────
export function calcTilt(
  e: React.MouseEvent<HTMLElement>,
  maxTilt: number = 8
): { rotateX: number; rotateY: number } {
  const rect = e.currentTarget.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  const centerX = rect.width / 2
  const centerY = rect.height / 2
  const rotateX = ((y - centerY) / centerY) * -maxTilt
  const rotateY = ((x - centerX) / centerX) * maxTilt
  return { rotateX, rotateY }
}

// ─── Viewport defaults ──────────────────────────────────────────────
export const viewportOnce = { once: true, margin: "-80px" as const }
export const viewportOnceDeep = { once: true, margin: "-120px" as const }
