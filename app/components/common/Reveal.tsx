"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { useReduceMotion } from "@/app/components/common/motionMode";

// tiny scroll reveal: wrap any element and it fades in, lifting a few px, once on screen.
//   <Reveal index={1}>
//     <p className="mt-40 text-description">…</p>
//   </Reveal>
// One-by-one: give siblings increasing `index` (each step adds STEP seconds).
// `show` hands the trigger to the parent instead (e.g. the sticky footer).

const EASE = [0.16, 1, 0.3, 1] as const;
const STEP = 0.08;
// later items join the sixth, so long lists don't trail off
const MAX_STEPS = 6;

type Props = {
  index?: number;
  // extra seconds before this one starts
  delay?: number;
  // lift distance in px
  y?: number;
  // parent-controlled trigger; omit to reveal when this wrapper scrolls into view
  show?: boolean;
  // only for the wrapper's own layout needs (e.g. shrink-0 in a flex row)
  className?: string;
  children: ReactNode;
};

const Reveal = ({ index = 0, delay = 0, y = 30, show, className, children }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const reduceMotion = useReduceMotion();
  const shown = show ?? inView;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y }}
      animate={shown ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.6, ease: EASE, delay: delay + Math.min(index, MAX_STEPS) * STEP }}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
