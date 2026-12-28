"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useReduceMotion } from "@/app/components/common/motionMode";

type Props = {
  src: string;
  alt?: string;
  // extra zoom once the image has scrolled away (0.08 = 108%)
  amount?: number;
  // next/image sizes
  sizes?: string;
  className?: string;
  preload?: boolean;
};

// zooms in while the image crosses the screen, and back out on the way up: 100% as it enters
// at the bottom (or at the top of the page, for an image already on the first screen),
// 100% + amount once it has left at the top
const ScrollZoomImage = ({ src, alt = "", amount = 0.08, sizes = "100vw", className = "", preload = false }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduceMotion();
  const { scrollY } = useScroll();
  // page scroll where the zoom starts (image enters) and ends (image has left)
  const [range, setRange] = useState<[number, number]>([0, 1000]);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const start = Math.max(0, top - window.innerHeight);
      const end = rect.bottom + window.scrollY;
      setRange([start, Math.max(start + 1, end)]);
    };
    measure();
    // its own size, and anything above it that moves it down the page
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    observer.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const scale = useTransform(scrollY, range, reduce ? [1, 1] : [1, 1 + amount], { clamp: true });

  return (
    <div ref={ref} aria-hidden={alt ? undefined : true} className={`absolute inset-0 overflow-hidden ${className}`}>
      <motion.div style={{ scale }} className="absolute inset-0 will-change-transform">
        <Image src={src} alt={alt} fill preload={preload} sizes={sizes} className="pointer-events-none object-cover" />
      </motion.div>
    </div>
  );
};

export default ScrollZoomImage;
