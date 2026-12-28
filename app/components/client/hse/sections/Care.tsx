"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Reveal from "@/app/components/common/Reveal";
import SplitHeader from "../sub-sections/SplitHeader";
import type { CareData } from "../types";

const STACKED = "(max-width: 639px)";

const Care = ({ data }: { data: CareData }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = Array.from(gridRef.current?.children ?? []);
    const stacked = window.matchMedia(STACKED);
    const observer = new IntersectionObserver(
      () => {
        const passed = cards.filter((card) => card.getBoundingClientRect().top <= window.innerHeight / 2).length;
        setActiveIndex(Math.max(0, passed - 1));
      },
      { rootMargin: "99999px 0px -50% 0px" },
    );
    const sync = () => {
      observer.disconnect();
      if (stacked.matches) cards.forEach((card) => observer.observe(card));
    };
    sync();
    stacked.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      stacked.removeEventListener("change", sync);
    };
  }, []);

  const hover = (index: number) => {
    if (!window.matchMedia(STACKED).matches) setActiveIndex(index);
  };

  return (
    <section className="pt-50 pb-140 lg:pt-140">
      <div className="container">
        <SplitHeader titleOne={data.titleOne} titleTwo={data.titleTwo} description={data.description} />

        <div ref={gridRef} className="grid gap-0.5 sm:grid-cols-2 lg:grid-cols-4">
          {data.items.map((item, i) => {
            const active = activeIndex === i;
            return (
              <Reveal key={item.title} index={i} className="h-full">
                <article
                  onPointerEnter={() => hover(i)}
                  className="relative isolate h-full sm:min-h-[300px] overflow-hidden rounded-[20px] bg-cream-background px-40 lg:max-xl:px-20 pt-30 pb-40 lg:min-h-[340px] 3xl:min-h-[392px]"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 -z-1 bg-[linear-gradient(180deg,#365888_0%,#173250_100%)] transition-opacity duration-500 calm:transition-none ${active ? "opacity-100" : "opacity-0"}`}
                  />
                  <Image
                    src={item.icon}
                    alt=""
                    aria-hidden="true"
                    width={54}
                    height={54}
                    className={`block size-[44px] transition-[filter] duration-500 calm:transition-none 3xl:size-[54px] ${active ? "brightness-0 invert" : ""}`}
                  />
                  <h3 className={`mt-30 text-subtitle transition-colors duration-500 calm:transition-none ${active ? "text-white" : "text-text-color"}`}>{item.title}</h3>
                  <p className={`mt-30 text-description transition-colors duration-500 calm:transition-none ${active ? "text-white" : "text-text-color/60"}`}>
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Care;
