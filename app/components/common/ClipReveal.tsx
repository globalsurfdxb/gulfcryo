"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView } from "motion/react";

type Props = {
  to?: "left" | "right";
  round?: string;
  from?: number;
  delay?: number;
  className?: string;
  children: ReactNode;
};

const ClipReveal = ({ to = "right", round = "10px", from = 0, delay = 0, className, children }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });
  const clip = (hidden: number) => `inset(0% ${to === "right" ? hidden : 0}% 0% ${to === "left" ? hidden : 0}% round ${round})`;

  return (
    <div ref={ref} className={className}>
      <motion.div
        className="absolute inset-0 overflow-hidden"
        initial={{ clipPath: clip(100 - from) }}
        animate={inView ? { clipPath: clip(0), transitionEnd: { clipPath: "none" } } : undefined}
        transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1], delay }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default ClipReveal;
