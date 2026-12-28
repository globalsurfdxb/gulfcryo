"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { useReduceMotion } from "@/app/components/common/motionMode";
import type { ReportChange, ReportMetric } from "../types";

const EASE = [0.16, 1, 0.3, 1] as const;
const GAP = 110;

const ROW = {
  hidden: { opacity: 0, y: 36 },
  shown: (delay: number) => ({ opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE, delay } }),
};
const PILL = {
  hidden: { opacity: 0, x: -14, clipPath: "inset(0% 100% 0% 0% round 12px)" },
  shown: (delay: number) => ({
    opacity: 1,
    x: 0,
    clipPath: "inset(0% 0% 0% 0% round 12px)",
    transition: { duration: 0.7, ease: EASE, delay },
    transitionEnd: { clipPath: "none" },
  }),
};

type RowProps = {
  metric: ReportMetric;
  className: string;
  queue: () => number;
};

const Pill = ({ change, delay }: { change: ReportChange; delay: number }) => (
  <motion.span
    variants={PILL}
    custom={delay}
    className={`inline-flex h-[36px] items-center gap-2 rounded-[10px] px-[16px] font-museo-sans-300 text-24 max-lg:text-[14px] lg:h-[44px] lg:gap-[10px] lg:rounded-[12px] lg:px-[24px] leading-none text-white 3xl:h-[51px] ${change.improved ? "bg-secondary" : "bg-[#DC2626]"}`}
  >
    <Image src="/assets/icons/arrow-up.svg" alt="" aria-hidden="true" width={24} height={24} className={`size-4 lg:size-5 3xl:size-6 ${change.trend === "down" ? "rotate-180" : ""}`} />
    <span>
      <span className="sr-only">{change.trend === "up" ? "Up " : "Down "}</span>
      {change.value}
    </span>
  </motion.span>
);

const Row = ({ metric, className, queue }: RowProps) => {
  const [delay, setDelay] = useState<number | null>(null);
  const reduceMotion = useReduceMotion();
  const start = delay ?? 0;

  return (
    <motion.tr
      variants={ROW}
      custom={start}
      initial="hidden"
      animate={delay !== null || reduceMotion ? "shown" : "hidden"}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      onViewportEnter={() => setDelay((current) => current ?? queue())}
      className={`${className} rounded-[10px] bg-white py-20 shadow-[0_0_0_2px_#3658880D] transition-[scale] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.008] calm:transition-none calm:hover:scale-100`}
    >
      <th scope="row" className="px-20 max-md:col-span-2 max-md:mb-20 md:pr-30 md:pl-30 lg:pl-80 min-[1900px]:pl-[79px] font-museo-sans-300 text-30 max-lg:text-[18px] leading-[1.3] tracking-[0.36px] text-text-color">
        {metric.label}
      </th>
      {metric.changes.map((change, i) => (
        <td key={i} className="max-md:pl-20">
          <Pill change={change} delay={start + 0.25 + i * 0.12} />
        </td>
      ))}
    </motion.tr>
  );
};

const ReportRows = ({ metrics, className }: { metrics: ReportMetric[]; className: string }) => {
  const nextAt = useRef(0);
  const queue = () => {
    const now = performance.now();
    const at = Math.max(now, nextAt.current);
    nextAt.current = at + GAP;
    return (at - now) / 1000;
  };

  return metrics.map((metric) => <Row key={metric.label} metric={metric} className={className} queue={queue} />);
};

export default ReportRows;
