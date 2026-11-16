"use client";

import { motion } from "motion/react";

type Props = {
  steps: string[];
  current: number;
  onChange: (index: number) => void;
  // seconds each step takes to fill before moving on
  duration?: number;
};

// the bar fills under the current step, then moves to the next and loops; clicking a step jumps to it.
// The parent owns `current`, so it can change other things (e.g. the image) with the step.
// equal shares of the width; from 3xl, fixed 125px tabs with 28px between them.
// The steps and the fill share it, so the fill always sits exactly under its step.
const columns = "grid grid-cols-[repeat(var(--steps),minmax(0,1fr))] 3xl:grid-cols-[repeat(var(--steps),125px)] 3xl:gap-x-[28px]";

const StepProgress = ({ steps, current, onChange, duration = 4 }: Props) => {
  return (
    <div style={{ "--steps": steps.length } as React.CSSProperties}>
      <ol className={columns}>
        {steps.map((step, i) => (
          <li key={step}>
            <button
              type="button"
              onClick={() => onChange(i)}
              aria-current={i === current ? "step" : undefined}
              className={`cursor-pointer text-19 leading-[1.31578947] tracking-[-1%] transition-colors duration-400 ${i === current ? "text-white" : "text-white/30 hover:text-white/70"}`}
            >
              {step}
            </button>
          </li>
        ))}
      </ol>

      {/* track across all steps; the fill sits under the current step and grows left → right */}
      <div className={`mt-[15px] h-[5px] rounded-[5px] bg-white/10 ${columns}`}>
        <motion.span
          key={current}
          aria-hidden="true"
          className="origin-left rounded-[5px] bg-linear-to-r from-white to-white/0"
          style={{ gridColumnStart: current + 1 }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration, ease: "linear" }}
          onAnimationComplete={() => onChange((current + 1) % steps.length)}
        />
      </div>
    </div>
  );
};

export default StepProgress;
