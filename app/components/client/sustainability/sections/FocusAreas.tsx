"use client";

import { useState } from "react";
import Image from "next/image";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import type { FocusAreasData } from "../types";

const pad = (n: number) => String(n).padStart(2, "0");
const EASE = "duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] calm:transition-none";
const GROW = "duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] calm:transition-none";

const FocusAreas = ({ data }: { data: FocusAreasData }) => {
  const [open, setOpen] = useState(0);

  return (
    <section className="py-140">
      <div className="container">
        <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} className="md:flex-row md:flex-wrap md:items-baseline md:gap-x-2" />

        <ul className="mt-30 lg:mt-50">
          {data.items.map((item, i) => {
            const active = i === open;
            return (
              <li key={item.title}>
                <Reveal
                  index={i}
                  className={`relative isolate grid grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-x-20 overflow-hidden px-20 py-30 transition-[color,height,border-radius] md:px-30 lg:grid-cols-[66px_max-content_minmax(0,1fr)_auto] lg:gap-x-0 lg:py-0 ${GROW} ${active ? "rounded-[10px] text-white lg:h-[193px]" : "rounded-none text-[#1C1C1C] lg:h-[100px] min-[1900px]:h-[108px]"}`}
                >
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 -z-2 transition-opacity calm:transition-none ${active ? "opacity-100 duration-0" : "opacity-0 duration-400 ease-out"}`}
                  >
                    <div
                      className={`absolute inset-0 overflow-hidden transition-[clip-path] calm:transition-none ${active ? "[clip-path:inset(0_0_0_0_round_10px)] duration-1000 ease-[cubic-bezier(0.77,0,0.175,1)]" : "[clip-path:inset(0_100%_0_0_round_10px)] delay-400 duration-0"}`}
                    >
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="(min-width: 1900px) 1600px, 100vw"
                        className={`object-cover transition-[translate,scale] will-change-transform calm:transition-none ${active ? "translate-x-0 scale-100 duration-1400 ease-[cubic-bezier(0.16,1,0.3,1)]" : "-translate-x-[8%] scale-110 delay-400 duration-0"}`}
                      />
                      <div className="absolute inset-0 bg-[#1C1C1CAB] lg:bg-[#1C1C1C91]" />
                    </div>
                  </div>
                  {i === 0 && <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-px bg-[#1C1C1C4D] transition-opacity lg:hidden ${EASE} ${active ? "opacity-0" : "opacity-100"}`} />}
                  <span aria-hidden="true" className={`absolute inset-x-0 bottom-0 h-px bg-[#1C1C1C4D] transition-opacity ${EASE} ${active || i + 1 === open ? "opacity-0" : "opacity-100"}`} />
  
                  <h3 className="col-span-2 grid grid-cols-subgrid">
                    <button
                      type="button"
                      id={`focus-area-${i}`}
                      aria-expanded={active}
                      aria-controls={`focus-area-panel-${i}`}
                      onClick={() => setOpen(i)}
                      className="col-span-2 grid cursor-pointer grid-cols-subgrid items-center text-left after:absolute after:inset-0 after:z-1 focus-visible:outline-none focus-visible:after:rounded-[10px] focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-secondary"
                    >
                      <span className={`font-museo-sans-300 text-24 leading-[130%] tracking-[0.015em] transition-colors ${EASE} ${active ? "text-white/60" : "text-[#1C1C1C99]"}`}>{pad(i + 1)}</span>
                      <span className="font-museo-sans-300 text-30 leading-[130%] tracking-[0.012em]">{item.title}</span>
                    </button>
                  </h3>
  
                  <div
                    id={`focus-area-panel-${i}`}
                    role="region"
                    aria-labelledby={`focus-area-${i}`}
                    className={`col-span-2 col-start-2 row-start-2 grid transition-[opacity,visibility,translate] lg:col-span-1 lg:col-start-3 lg:row-start-1 ${EASE} ${active ? "visible translate-y-0 grid-rows-[1fr] opacity-100 delay-250" : "invisible translate-y-[12px] grid-rows-[0fr] opacity-0 delay-0"}`}
                  >
                    <p className="min-h-0 overflow-hidden pt-20 text-description text-white/80 lg:max-w-[calc(640px+var(--space-140))] lg:pt-0 lg:pr-30 lg:pl-140 min-[1900px]:max-w-[785px] min-[1900px]:pl-[145px]">{item.description}</p>
                  </div>
  
                  <span
                    aria-hidden="true"
                    className={`relative col-start-3 row-start-1 grid size-[40px] place-items-center rounded-full border-[1.5px] transition-colors lg:col-start-4 ${EASE} ${active ? "border-white text-white" : "border-[#1C1C1C] text-[#1C1C1C]"}`}
                  >
                    <span className="absolute h-[1.5px] w-[18px] bg-current" />
                    <span className={`absolute h-[18px] w-[1.5px] bg-current transition-[scale] ${EASE} ${active ? "scale-y-0" : "scale-y-100"}`} />
                  </span>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default FocusAreas;
