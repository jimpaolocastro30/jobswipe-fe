"use client";

/**
 * Single client entry for Framer Motion — keeps Turbopack/HMR chunk graph stable
 * when feature modules (e.g. swipe deck) change transform usage.
 */
export {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  type PanInfo,
} from "framer-motion";
