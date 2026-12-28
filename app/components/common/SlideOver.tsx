"use client";

import { useEffect, useLayoutEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useReduceMotion } from "@/app/components/common/motionMode";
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
  const stageRef = useRef<HTMLDivElement>(null);
  const reduce = useReduceMotion();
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

  // the stage is at least a screen tall but grows with the section, so nothing is cut on short screens;
  // the block is the stage plus 1.4 screens of scroll for the pause and the rise
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const block = blockRef.current;
    if (!stage || !block || !active) return;
    const set = () => block.style.setProperty("--stage-h", `${stage.offsetHeight}px`);
    set();
    const observer = new ResizeObserver(set);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [active]);

  // 0 when the stage pins, 1 when it lets go (its height can exceed the screen, so measured, not "end end")
  const { scrollY } = useScroll();
  const scrollYProgress = useTransform(scrollY, () => {
    const block = blockRef.current;
    const stage = stageRef.current;
    if (!block || !stage) return 0;
    const span = block.offsetHeight - stage.offsetHeight;
    return span > 0 ? Math.min(1, Math.max(0, -block.getBoundingClientRect().top / span)) : 0;
  });
  // tied straight to scroll (Lenis smooths it): a short pause on the frozen page first, then the
  // rise; it lands exactly as the pin ends, so it carries straight on scrolling with no hold at the top
  const y = useTransform(scrollYProgress, [0, 0.18, 1], ["100svh", "100svh", "0svh"]);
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
      {/* starts one screen early, so it pins exactly when `before` freezes; then 1.4 screens of pause + rise.
          Click-through, so the content underneath stays usable */}
      <div ref={blockRef} className="pointer-events-none relative z-10 mt-[-100svh] h-[calc(var(--stage-h,100svh)+140svh)]">
        <div ref={stageRef} className="sticky top-0 min-h-svh overflow-hidden">
          {/* darkens what it covers, in the section's navy */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: shade }}
            className="absolute inset-0 bg-[linear-gradient(252.69deg,rgba(19,41,66,0.55)_0%,rgba(19,41,66,0.85)_100%)]"
          />
          <motion.div style={{ y }} className="pointer-events-auto relative">
            {children}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default SlideOver;
