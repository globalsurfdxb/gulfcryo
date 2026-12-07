"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";

// "always animate" mode (/v2): the device's reduce-motion setting is ignored, so every visitor gets
// the full animations. Off (/): reduce-motion is respected.
// CSS and Tailwind's calm: read the same mode from <html data-motion="always">.
const AlwaysAnimateContext = createContext(false);

export const MotionModeProvider = ({ alwaysAnimate, children }: { alwaysAnimate: boolean; children: ReactNode }) => (
  <AlwaysAnimateContext.Provider value={alwaysAnimate}>{children}</AlwaysAnimateContext.Provider>
);

// drop-in for motion's useReducedMotion that honours the mode
export const useReduceMotion = () => {
  const alwaysAnimate = useContext(AlwaysAnimateContext);
  const reduce = useReducedMotion();
  return alwaysAnimate ? false : reduce;
};

// for plain event handlers (no hooks)
export const prefersReducedMotion = () =>
  document.documentElement.dataset.motion !== "always" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
