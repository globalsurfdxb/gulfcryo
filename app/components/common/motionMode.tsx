"use client";

import { createContext, useContext, useLayoutEffect, useSyncExternalStore, type ReactNode } from "react";
import { MotionGlobalConfig } from "motion/react";

// "always animate" mode (/v2): the device's reduce-motion setting is ignored, so every visitor gets
// the full animations. Off (/): reduce-motion is respected.
// CSS and Tailwind's calm: read the same mode from <html data-motion="always">.
const AlwaysAnimateContext = createContext(false);

const REDUCE = "(prefers-reduced-motion: reduce)";
const subscribeReduce = (onChange: () => void) => {
  const mq = window.matchMedia(REDUCE);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
const useDeviceReduce = () => useSyncExternalStore(subscribeReduce, () => window.matchMedia(REDUCE).matches, () => false);

export const MotionModeProvider = ({ alwaysAnimate, children }: { alwaysAnimate: boolean; children: ReactNode }) => {
  const reduce = useDeviceReduce() && !alwaysAnimate;
  useLayoutEffect(() => {
    MotionGlobalConfig.skipAnimations = reduce;
  }, [reduce]);
  return <AlwaysAnimateContext.Provider value={alwaysAnimate}>{children}</AlwaysAnimateContext.Provider>;
};

// drop-in for motion's useReducedMotion that honours the mode
export const useReduceMotion = () => {
  const alwaysAnimate = useContext(AlwaysAnimateContext);
  const reduce = useDeviceReduce();
  return alwaysAnimate ? false : reduce;
};

// for plain event handlers (no hooks)
export const prefersReducedMotion = () =>
  document.documentElement.dataset.motion !== "always" &&
  window.matchMedia(REDUCE).matches;
