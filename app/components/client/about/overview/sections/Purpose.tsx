"use client";

import { useState } from "react";
import Image from "next/image";
import { purposeData } from "../data";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import WipeImages from "@/app/components/common/WipeImages";

type Props = {
  data: typeof purposeData;
};

const Purpose = ({ data }: Props) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="overflow-x-clip bg-cream-background py-140">
      <div className="container [container-type:inline-size]">
        <div className="flex flex-col gap-30 border-b border-[#1C1C1C4D] pb-30 min-[1900px]:pb-[33px] lg:flex-row lg:items-start lg:justify-between lg:gap-50">
          <SectionTitle titleOne={data.title} />
          <Reveal index={1}>
            <p className="text-description text-text-color/60 lg:max-w-[58ch] lg:mt-[3px]">{data.description}</p>
          </Reveal>
        </div>

        <div className="mt-100 grid gap-60 lg:grid-cols-[minmax(0,819fr)_minmax(0,686fr)] lg:gap-x-90">
          <div role="tablist" aria-label={data.title}>
            {data.tabs.map((tab, i) => {
              const active = activeIndex === i;
              return (
                <Reveal key={tab.number} index={i}>
                  <button
                    type="button"
                    role="tab"
                    id={`purpose-tab-${i}`}
                    aria-selected={active}
                    aria-controls="purpose-panel"
                    onPointerEnter={() => setActiveIndex(i)}
                    onFocus={() => setActiveIndex(i)}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => setActiveIndex(i)}
                    className={`relative isolate flex w-full cursor-default items-center max-h-[168px] py-40 pr-60 text-left uppercase transition-colors calm:transition-none ${active ? "text-white delay-220 duration-250" : "text-text-color/60 duration-400"}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 right-0 left-[calc(-1*(100vw-100cqw)/2)] -z-10 transition-opacity calm:transition-none ${active ? "opacity-100 duration-0" : "opacity-0 duration-400 ease-out"}`}
                    >
                      <span
                        className={`absolute inset-0 bg-linear-to-b from-primary to-[#6181B4] transition-[clip-path] calm:transition-none ${active ? "[clip-path:inset(0_0_0_0_round_0_10px_10px_0)] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]" : "[clip-path:inset(0_100%_0_0_round_0_10px_10px_0)] delay-400 duration-0"}`}
                      />
                    </span>
                    <span
                      aria-hidden="true"
                      className={`absolute right-0 bottom-0 h-px w-screen bg-[#1C1C1C1A] transition-opacity duration-400 calm:transition-none ${active || activeIndex === i + 1 ? "opacity-0" : "opacity-100"}`}
                    />

                    <span className="w-[clamp(64px,10.26vw,195px)] shrink-0 font-museo-sans-300 text-50 leading-[1.2]">{tab.number}</span>
                    <span className="min-w-0 flex-1 font-museo-sans-300 text-50 leading-[1.2]">{tab.title}</span>
                    <Image
                      src={tab.icon}
                      alt=""
                      width={100}
                      height={100}
                      className={`size-14 shrink-0 transition-[filter] calm:transition-none md:size-18 3xl:size-25 ${active ? "brightness-0 invert delay-350 duration-250" : "duration-400"}`}
                    />
                  </button>
                </Reveal>
              );
            })}
          </div>

          <Reveal index={1}>
            <div id="purpose-panel" role="tabpanel" aria-labelledby={`purpose-tab-${activeIndex}`}>
              <WipeImages
                images={data.tabs.map((tab) => ({ src: tab.image, alt: tab.imageAlt }))}
                active={activeIndex}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="aspect-1032/680 rounded-[10px]"
              />
              <div className="mt-30 grid">
                {data.tabs.map((tab, i) => (
                  <p
                    key={tab.number}
                    aria-hidden={activeIndex !== i}
                    className={`col-start-1 row-start-1 text-description-3 text-text-color/70 transition-opacity duration-500 ${activeIndex === i ? "opacity-100 delay-150" : "opacity-0"}`}
                  >
                    {tab.text}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Purpose;
