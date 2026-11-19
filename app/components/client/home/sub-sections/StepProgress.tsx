"use client";

import { motion } from "motion/react";

type Props = {
  steps: string[];
  current: number;
  onChange: (index: number) => void;
  // seconds per step
  duration?: number;
};

// below md the labels spread evenly (justify-between); from md they sit in equal columns.
// Each step owns its fill segment, so the fill always lines up with its label.
// ::before draws the shared track at the list's bottom; the gap above it is --gap
// (7px below md, 15px from md), and the list's padding is that gap + the 5px track
const listClass =
  "relative flex justify-between [--gap:7px] md:[--gap:15px] pb-[calc(var(--gap)+5px)] before:absolute before:inset-x-0 before:bottom-0 before:h-[5px] before:rounded-[5px] before:bg-white/10 md:grid md:grid-cols-[repeat(var(--steps),minmax(0,1fr))] 3xl:grid-cols-[repeat(var(--steps),125px)] 3xl:gap-x-[28px]";

const StepProgress = ({ steps, current, onChange, duration = 4 }: Props) => {
  return (
    <ol style={{ "--steps": steps.length } as React.CSSProperties} className={listClass}>
      {steps.map((step, i) => (
        <li key={step} className="relative">
          <button
            type="button"
            onClick={() => onChange(i)}
            aria-current={i === current ? "step" : undefined}
            className={`cursor-pointer text-19 leading-[1.31578947] tracking-[-1%] transition-colors duration-400 ${i === current ? "text-white" : "text-white/30 hover:text-white/70"}`}
          >
            {step}
          </button>
          {i === current && (
            <motion.span
              key={current}
              aria-hidden="true"
              className="absolute inset-x-0 top-[calc(100%+var(--gap))] h-[5px] origin-left rounded-[5px] bg-linear-to-r from-white to-white/0"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration, ease: "linear" }}
              onAnimationComplete={() => onChange((current + 1) % steps.length)}
            />
          )}
        </li>
      ))}
    </ol>
  );
};

export default StepProgress;
