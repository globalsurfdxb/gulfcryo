"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useReduceMotion } from "@/app/components/common/motionMode";

type Props = {
  src: string;
  alt?: string;
  className?: string;
};

// background image that drifts slower than the page while its section scrolls past
const ParallaxImage = ({ src, alt = "", className = "" }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduceMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // image is 130% tall, so ±10% of it stays within the spare 15% each side
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-10%", "10%"]);

  return (
    <div ref={ref} aria-hidden={alt ? undefined : true} className={`absolute inset-0 overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="absolute inset-x-0 top-[-15%] h-[130%] will-change-transform">
        <Image src={src} alt={alt} fill sizes="100vw" className="pointer-events-none object-cover" />
      </motion.div>
    </div>
  );
};

export default ParallaxImage;
