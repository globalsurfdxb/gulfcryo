"use client";

import { useState } from "react";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import ArrowIcon from "@/app/components/common/ArrowIcon";
import type { DownloadsData } from "../types";

const Downloads = ({ data }: { data: DownloadsData }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-cream-background py-140">
      <div className="container">
        <SectionTitle titleOne={data.title} />
        <Reveal index={1}>
          <p className="mt-30 text-subtitle leading-[1.3667] text-text-color/60">{data.description}</p>
        </Reveal>

        <div className="mt-30 lg:mt-50 grid gap-20 md:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item, i) => {
            const active = activeIndex === i;
            return (
              <Reveal key={item.title} index={i} className="h-full">
                <a
                  href={item.href}
                  onPointerEnter={() => setActiveIndex(i)}
                  onFocus={() => setActiveIndex(i)}
                  className={`group flex h-full min-h-[110px] items-center justify-between gap-20 rounded-[20px] px-30 py-30 transition-colors duration-500 calm:transition-none 3xl:min-h-[143px] 3xl:px-40 ${active ? "bg-primary" : "bg-white"}`}
                >
                  <span className="flex flex-col gap-[5px]">
                    <span className={`font-museo-sans-700 text-19 leading-[1.2] tracking-[0.02em] uppercase transition-colors duration-500 calm:transition-none ${active ? "text-white" : "text-text-color"}`}>
                      {item.title}
                    </span>
                    <span className={`font-museo-sans-300 text-19 leading-[1.2] uppercase transition-colors duration-500 calm:transition-none ${active ? "text-white/60" : "text-text-color/60"}`}>
                      {item.meta}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex size-[48px] shrink-0 items-center justify-center rounded-full border transition-colors duration-500 calm:transition-none 3xl:size-[60px] ${active ? "border-white/20 text-white" : "border-secondary text-primary"}`}
                  >
                    <ArrowIcon className="size-5 rotate-90 transition-transform duration-300 group-hover:translate-y-1 group-focus-visible:translate-y-1 calm:transition-none md:size-6" />
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Downloads;
