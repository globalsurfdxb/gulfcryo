"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { CARD_HIDDEN, CARD_SHOWN, REVEAL_EASE, REVEAL_MARGIN, revealTransition } from "@/app/components/common/cardReveal";
import CountUp from "@/app/components/common/CountUp";
import styles from "./StatCards.module.css";

export type StatCard = {
  value: number;
  suffix?: string;
  label: string;
};

const STEP = 0.15;
const CARD = {
  hidden: CARD_HIDDEN,
  shown: (i: number) => ({ ...CARD_SHOWN, transition: revealTransition(i) }),
};
const VALUE = {
  hidden: { y: "60%", opacity: 0 },
  shown: (i: number) => ({ y: "0%", opacity: 1, transition: { duration: 0.9, ease: REVEAL_EASE, delay: i * STEP + 0.25 } }),
};
const LABEL = {
  hidden: { x: 24, opacity: 0 },
  shown: (i: number) => ({ x: 0, opacity: 1, transition: { duration: 0.9, ease: REVEAL_EASE, delay: i * STEP + 0.4 } }),
};

const StatCards = ({ stats, className = "" }: { stats: StatCard[]; className?: string }) => {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { once: true, margin: REVEAL_MARGIN });

  return (
    <ul ref={ref} className={`grid grid-cols-2 gap-[2px] lg:grid-cols-4 ${className}`}>
      {stats.map((stat, i) => (
        <li key={stat.label}>
          <motion.div custom={i} variants={CARD} initial="hidden" animate={inView ? "shown" : "hidden"} className={`${styles.card} flex h-[clamp(160px,11.35vw,218px)] min-[1900px]:h-[218px] flex-col justify-between rounded-[10px] bg-primary p-30 text-white lg:pr-60 min-[1900px]:p-[35px] min-[1900px]:pr-60`}>
            <motion.p custom={i} variants={VALUE} className="font-museo-sans-300 text-90 leading-none">
              <CountUp value={stat.value} suffix={stat.suffix} delay={i * STEP + 0.2} />
              <span className="sr-only">
                {stat.value}
                {stat.suffix} {stat.label}
              </span>
            </motion.p>
            <motion.p custom={i} variants={LABEL} aria-hidden="true" className="self-end text-right font-museo-sans-700 text-15 uppercase leading-[0.97] tracking-[0.02em] text-white/80">
              {stat.label}
            </motion.p>
          </motion.div>
        </li>
      ))}
    </ul>
  );
};

export default StatCards;
