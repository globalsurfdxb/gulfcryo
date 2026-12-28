"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "motion/react";
import { useReduceMotion } from "@/app/components/common/motionMode";
import type { NetworkData } from "../types";

const LAST_STEP = 7;

const PHOTO = {
  hidden: { clipPath: "inset(100% 0% 0% 0% round 20px)" },
  shown: (i: number) => ({
    clipPath: "inset(0% 0% 0% 0% round 20px)",
    transition: { duration: 1, ease: [0.65, 0, 0.35, 1] as const, delay: Math.min(i, LAST_STEP) * 0.12 },
    transitionEnd: { clipPath: "none" },
  }),
};

const NetworkStrip = ({ images }: { images: NetworkData["images"] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const reduceMotion = useReduceMotion();
  const run = [...images, ...images];

  return (
    <div ref={ref} className="mt-50 lg:mt-60">
      <motion.div
        initial="hidden"
        animate={inView || reduceMotion ? "shown" : "hidden"}
        className={`flex w-max animate-marquee [animation-duration:80s] will-change-transform calm:animate-none ${inView ? "" : "[animation-play-state:paused]"}`}
      >
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
            {run.map((image, i) => (
              <li key={`${image.src}-${i}`} className={`shrink-0 pr-2.5 lg:pr-30 min-[1900px]:pr-[28px] ${i % 2 === 1 ? "pt-50 min-[1900px]:pt-[54px]" : "pb-50 min-[1900px]:pb-[54px]"}`}>
                <motion.div variants={PHOTO} custom={copy === 0 ? i : LAST_STEP} className="relative aspect-[413/441] w-[clamp(220px,21.75vw,413px)] overflow-hidden rounded-[20px]">
                  <Image src={image.src} alt={copy === 0 && i < images.length ? image.alt : ""} fill sizes="(min-width: 1900px) 413px, 22vw" className="object-cover" />
                </motion.div>
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </div>
  );
};

export default NetworkStrip;
