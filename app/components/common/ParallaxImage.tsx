"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useReduceMotion } from "@/app/components/common/motionMode";

type Props = {
  src: string;
  alt?: string;
  // drift, in % of the image's height each way (10 = default, 3 = barely there; keep ≤ 15)
  amount?: number;
  // next/image sizes
  sizes?: string;
  className?: string;
};

// background image that drifts slower than the page while its section scrolls past
const ParallaxImage = ({ src, alt = "", amount = 10, sizes = "100vw", className = "" }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduceMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // spare 1.5× the drift above and below, so the edges never show (10 → 130% tall, top -15%)
  const spare = amount * 1.5;
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : [`-${amount}%`, `${amount}%`]);

  return (
    <div ref={ref} aria-hidden={alt ? undefined : true} className={`absolute inset-0 overflow-hidden ${className}`}>
      <motion.div
        style={{ y, top: `-${spare}%`, height: `${100 + spare * 2}%` }}
        className="absolute inset-x-0 will-change-transform"
      >
        <Image src={src} alt={alt} fill sizes={sizes} className="pointer-events-none object-cover" />
      </motion.div>
    </div>
  );
};

export default ParallaxImage;
