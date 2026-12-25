"use client";

import { Fragment, useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useReduceMotion } from "@/app/components/common/motionMode";

type Props = {
  text: string;
  from?: string;
  to?: string;
  className?: string;
};

type WordProps = {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  from: string;
  to: string;
  reduce: boolean;
};

const Word = ({ word, progress, range, from, to, reduce }: WordProps) => {
  const color = useTransform(progress, range, [from, to]);
  return <motion.span style={{ color: reduce ? to : color }}>{word}</motion.span>;
};

const ScrollFillText = ({ text, from = "#1C1C1C4D", to = "#1C1C1C", className = "" }: Props) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = Boolean(useReduceMotion());
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  const step = 1 / words.length;

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <Word word={word} progress={scrollYProgress} range={[i * step, (i + 1) * step]} from={from} to={to} reduce={reduce} />
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </p>
  );
};

export default ScrollFillText;
