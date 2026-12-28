"use client";

import { useRef } from "react";
import Image from "next/image";
import { useInView } from "motion/react";
import Reveal from "@/app/components/common/Reveal";
import type { TogetherData } from "../types";

type Props = {
  images: TogetherData["images"];
  ratios: string[];
  className?: string;
};

const TogetherStrip = ({ images, ratios, className = "" }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  return (
    <div ref={ref} className={`mx-[calc(50%-50vw)] ${className}`}>
      <Reveal index={2}>
        <div className={`flex w-max animate-marquee [animation-duration:45s] calm:animate-none ${inView ? "" : "[animation-play-state:paused]"}`}>
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
              {images.map((image, i) => (
                <li key={image.src} className="shrink-0 pr-2.5">
                  <div style={{ aspectRatio: ratios[i] }} className="relative h-[240px] overflow-hidden rounded-[10px] md:h-[300px]">
                    <Image src={image.src} alt={copy === 0 ? image.alt : ""} fill sizes="(min-width: 768px) 445px, 356px" className="object-cover" />
                  </div>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </Reveal>
    </div>
  );
};

export default TogetherStrip;
