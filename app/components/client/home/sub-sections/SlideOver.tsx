"use client";

import { useEffect, useLayoutEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { STAGE_PINNED_EVENT } from "@/app/components/common/events";

// wide screens only
const WIDE = "(min-width: 1280px)";
const subscribeWide = (onChange: () => void) => {
  const query = window.matchMedia(WIDE);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

type Props = {
  // content that freezes once its end reaches the bottom of the screen
  before: ReactNode;
  // full-screen section that slides up over it from below
  children: ReactNode;
};

const SlideOver = ({ before, children }: Props) => {
  const beforeRef = useRef<HTMLDivElement>(null);
  const blockRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const wide = useSyncExternalStore(subscribeWide, () => window.matchMedia(WIDE).matches, () => true);
  const active = wide && !reduce;

  // `before` sticks with its bottom on the screen's bottom
  useLayoutEffect(() => {
    const el = beforeRef.current;
    if (!el || !active) return;
    const set = () => el.style.setProperty("--before-h", `${el.offsetHeight}px`);
    set();
    const observer = new ResizeObserver(set);
    observer.observe(el);
    return () => observer.disconnect();
  }, [active]);

  const { scrollYProgress } = useScroll({ target: blockRef, offset: ["start start", "end end"] });
  // tied straight to scroll (Lenis smooths it): a short pause on the frozen page first, then the
  // rise; it lands exactly as the pin ends, so it carries straight on scrolling with no hold at the top
  const y = useTransform(scrollYProgress, [0, 0.18, 1], ["100%", "100%", "0%"]);
  const shade = useTransform(scrollYProgress, [0, 0.18, 1], [0, 0, 1]);

  // header steps aside while pinned
  const pinned = useRef(false);
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const now = active && p > 0 && p < 1;
    if (now === pinned.current) return;
    pinned.current = now;
    window.dispatchEvent(new CustomEvent(STAGE_PINNED_EVENT, { detail: now }));
  });
  useEffect(
    () => () => {
      if (pinned.current) window.dispatchEvent(new CustomEvent(STAGE_PINNED_EVENT, { detail: false }));
    },
    [],
  );

  if (!active) {
    return (
      <>
        {before}
        {children}
      </>
    );
  }

  return (
    <div className="relative">
      <div ref={beforeRef} className="sticky top-[calc(100svh-var(--before-h,100svh))]">
        {before}
      </div>
      {/* starts one screen early, so it pins exactly when `before` freezes; the extra 1.4 screens = pause + rise.
          Click-through, so the content underneath stays usable */}
      <div ref={blockRef} className="pointer-events-none relative z-10 mt-[-100svh] h-[240svh]">
        <div className="sticky top-0 h-svh overflow-hidden">
          {/* darkens what it covers, in the section's navy */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: shade }}
            className="absolute inset-0 bg-[linear-gradient(252.69deg,rgba(19,41,66,0.55)_0%,rgba(19,41,66,0.85)_100%)]"
          />
          <motion.div style={{ y }} className="pointer-events-auto relative h-full">
            {children}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default SlideOver;
