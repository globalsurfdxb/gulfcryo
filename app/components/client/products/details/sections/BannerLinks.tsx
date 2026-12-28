"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "motion/react";
import { useReduceMotion } from "@/app/components/common/motionMode";
import type { BannerData } from "../types";

const EASE = [0.16, 1, 0.3, 1] as const;
const LINE = {
  hidden: { scaleX: 0 },
  shown: { scaleX: 1, transition: { duration: 1, ease: [0.65, 0, 0.35, 1] as const } },
};
const LIST = {
  hidden: {},
  shown: { transition: { delayChildren: 0.45, staggerChildren: 0.1 } },
};
const PILL = {
  hidden: { opacity: 0, x: -24, clipPath: "inset(0% 100% 0% 0% round 22px)" },
  shown: { opacity: 1, x: 0, clipPath: "inset(0% 0% 0% 0% round 22px)", transition: { duration: 0.8, ease: EASE }, transitionEnd: { clipPath: "none" } },
};

const BannerLinks = ({ links }: Pick<BannerData, "links">) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const reduceMotion = useReduceMotion();

  return (
    <motion.div ref={ref} initial="hidden" animate={inView || reduceMotion ? "shown" : "hidden"}>
      <motion.hr variants={LINE} className="mt-30 mb-50 origin-left border-white/60" />
      <motion.ul variants={LIST} className="flex flex-wrap gap-[5px]">
        {links.map((link) => (
          <motion.li key={link.label} variants={PILL}>
            <Link
              href={link.href}
              className="flex h-[44px] items-center rounded-full bg-[#FFFFFF1C] px-20 text-description-3 leading-none text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span className="text-trim">{link.label}</span>
            </Link>
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  );
};

export default BannerLinks;
