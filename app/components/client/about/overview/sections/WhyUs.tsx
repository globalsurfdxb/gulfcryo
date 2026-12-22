"use client";

import { useState } from "react";
import Image from "next/image";
import { whyUsData } from "../data";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";

type Props = {
  data: typeof whyUsData;
  // inline SVG markup per item, read on the server
  icons: string[];
};

// active icon: 2px strokes in primary; the filled outline in icon 8 gets a 1px stroke to match
const ICON_ACTIVE =
  "[&_[stroke]]:stroke-primary [&_[stroke]]:[stroke-opacity:1] [&_[stroke]]:[stroke-width:2] [&_[fill]:not([fill=none])]:fill-primary [&_[fill]:not([fill=none])]:[fill-opacity:1] [&_[fill]:not([fill=none])]:stroke-primary [&_[fill]:not([fill=none])]:[stroke-width:1]";

const WhyUs = ({ data, icons }: Props) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-140">
      <div className="container">
        <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} />

        <div className="mt-80 grid gap-60 lg:grid-cols-[minmax(0,409px)_1fr] lg:gap-x-130">
          <Reveal className="lg:self-center">
            <div className="relative aspect-409/468 w-full max-w-[409px] overflow-hidden rounded-[10px]">
              {data.items.map((item, i) => (
                <Image
                  key={item.title}
                  src={item.image}
                  alt={activeIndex === i ? item.imageAlt : ""}
                  fill
                  sizes="(min-width: 1024px) 409px, 100vw"
                  className={`object-cover transition-opacity duration-700 ease-out ${activeIndex === i ? "opacity-100" : "opacity-0"}`}
                />
              ))}
            </div>
            <div className="mt-30 grid max-w-[409px]">
              {data.items.map((item, i) => (
                <p
                  key={item.title}
                  aria-hidden={activeIndex !== i}
                  className={`col-start-1 row-start-1 text-description-3 text-text-color/70 transition-opacity duration-500 ${activeIndex === i ? "opacity-100 delay-150" : "opacity-0"}`}
                >
                  {item.text}
                </p>
              ))}
            </div>
          </Reveal>

          <div role="tablist" aria-label={data.titleOne} aria-orientation="vertical">
            {data.items.map((item, i) => {
              const active = activeIndex === i;
              return (
                <Reveal key={item.title} index={i}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onPointerEnter={() => setActiveIndex(i)}
                    onFocus={() => setActiveIndex(i)}
                    onClick={() => setActiveIndex(i)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-30 border-b border-[#1C1C1C4D] ${i === 0 ? "pb-30 3xl:pb-[35px]" : "py-30 3xl:py-[35px]"} text-left transition-colors duration-500 ${active ? "text-text-color" : "text-text-color/60"}`}
                  >
                    <span className="text-50 text-trim -tracking-[0.01em] font-museo-sans-100">{item.title}</span>
                    <span
                      aria-hidden="true"
                      dangerouslySetInnerHTML={{ __html: icons[i] }}
                      className={`flex h-10 shrink-0 items-center md:h-11 3xl:h-[50px] [&_path]:transition-[stroke,stroke-width,fill] [&_path]:duration-500 [&_svg]:h-full [&_svg]:w-auto [&_svg]:overflow-visible ${active ? ICON_ACTIVE : ""}`}
                    />
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
