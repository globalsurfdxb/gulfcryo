"use client";

import { useEffect } from "react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useReduceMotion } from "@/app/components/common/motionMode";

type Props = {
  value: string;
  // starts the count-up (e.g. once on screen)
  play: boolean;
  // shown as written, no count-up
  still?: boolean;
  className?: string;
};

// counts up the last 100; hidden final value holds the width
const COUNT_SPAN = 100;

// figure like "70+" or "1,200" that counts up to its value
const Figure = ({ value, play, still = false, className = "" }: Props) => {
  const reduce = useReduceMotion();
  const match = still ? null : value.match(/\d[\d,]*/);
  const counts = match !== null;
  const target = match ? parseInt(match[0].replace(/,/g, ""), 10) : 0;
  const from = Math.max(0, target - COUNT_SPAN);
  const count = useMotionValue(target);
  const text = useTransform(count, (current) => {
    if (!match) return value;
    const rounded = Math.round(current);
    const number = match[0].includes(",") ? rounded.toLocaleString("en-US") : String(rounded);
    const start = match.index ?? 0;
    return value.slice(0, start) + number + value.slice(start + match[0].length);
  });

  useEffect(() => {
    if (!play || !counts || reduce) return;
    count.set(from);
    const controls = animate(count, target, { duration: 1.4, ease: [0.16, 1, 0.3, 1] });
    return () => {
      controls.stop();
      count.set(target);
    };
  }, [play, counts, reduce, count, from, target]);

  if (!counts) return <span className={className}>{value}</span>;
  return (
    <span className={`inline-grid tabular-nums ${className}`}>
      <span className="invisible col-start-1 row-start-1">{value}</span>
      <motion.span className="col-start-1 row-start-1" aria-hidden="true">
        {text}
      </motion.span>
      <span className="sr-only">{value}</span>
    </span>
  );
};

export default Figure;
