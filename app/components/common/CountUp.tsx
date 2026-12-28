"use client";

import { useEffect, useRef } from "react";
import { animate, useInView } from "motion/react";
import { useReduceMotion } from "@/app/components/common/motionMode";

type Props = {
  value: number;
  suffix?: string;
  delay?: number;
  className?: string;
};

const CountUp = ({ value, suffix = "", delay = 0, className = "" }: Props) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduceMotion = useReduceMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || (inView && !reduceMotion)) return;
    el.textContent = `${reduceMotion ? value : 0}${suffix}`;
  }, [reduceMotion, inView, value, suffix]);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion || !inView) return;
    const controls = animate(0, value, {
      duration: 1.8,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduceMotion, value, suffix, delay]);

  return (
    <span ref={ref} aria-hidden="true" className={`tabular-nums ${className}`}>
      {`${value}${suffix}`}
    </span>
  );
};

export default CountUp;
