"use client";

import { useRef, type CSSProperties } from "react";
import Image from "next/image";
import { useInView } from "motion/react";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import StatCards from "@/app/components/common/StatCards";
import type { TogetherData } from "../types";

const TILES = [
  { cls: "lg:col-start-1 lg:row-start-1 aspect-[359/282] lg:z-4", dx: "158.64%", dy: "0%", r: "-14deg", s: "1", clip: "inset(0% 15.74% round 10px)" },
  { cls: "lg:col-start-3 lg:row-start-1 aspect-[223/282] lg:z-3", dx: "114.13%", dy: "0%", r: "-7deg", s: "1.1031", clip: "inset(4.68% 0% round 9px)" },
  { cls: "lg:col-start-5 lg:row-start-1 aspect-[246/282] lg:z-6", dx: "0%", dy: "0%", r: "0deg", s: "1", clip: "inset(0% 0% round 10px)" },
  { cls: "lg:col-start-7 lg:row-start-1 aspect-[326/282] lg:z-5", dx: "-93.87%", dy: "0%", r: "7deg", s: "1", clip: "inset(0% 12.27% round 10px)" },
  { cls: "lg:col-start-9 lg:row-span-3 lg:row-start-1 aspect-[359/548] lg:aspect-auto lg:z-2", dx: "-187.33%", dy: "-24.27%", r: "14deg", s: "1", clip: "inset(24.27% 15.74% round 10px)" },
  { cls: "lg:col-start-1 lg:row-start-3 aspect-[359/242] lg:z-1", dx: "158.64%", dy: "-118.18%", r: "-21deg", s: "1.1653", clip: "inset(0% 20.6% round 9px)" },
];

const Together = ({ data }: { data: TogetherData }) => {
  const gridRef = useRef<HTMLDivElement>(null);
  const spread = useInView(gridRef, { once: true, amount: 0.55 });

  return (
    <section className="pt-50 pb-140 min-[1900px]:pt-[52px]">
      <div className="container [container-type:inline-size]">
        <div ref={gridRef} data-spread={spread} className="group grid grid-cols-2 gap-[12px] md:grid-cols-3 lg:grid-cols-[359fr_24fr_223fr_20fr_246fr_20fr_326fr_24fr_359fr] lg:grid-rows-[auto_1.5cqw_minmax(15.125cqw,auto)] lg:gap-0 min-[1900px]:grid-rows-[auto_1.5cqw_15.125cqw]">
          {data.images.map((image, i) => {
            const tile = TILES[i];
            return (
              <div
                key={image.src}
                style={{ "--dx": tile.dx, "--dy": tile.dy, "--r": tile.r, "--s": tile.s, "--clip": tile.clip } as CSSProperties}
                className={`relative overflow-hidden rounded-[10px] will-change-transform lg:[clip-path:inset(0%_0%_round_10px)] lg:transition-[translate,rotate,scale,clip-path] lg:duration-1400 lg:ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[spread=false]:lg:translate-x-(--dx) group-data-[spread=false]:lg:translate-y-(--dy) group-data-[spread=false]:lg:rotate-(--r) group-data-[spread=false]:lg:scale-(--s) group-data-[spread=false]:lg:[clip-path:var(--clip)] calm:translate-0! calm:rotate-0! calm:scale-100! calm:[clip-path:none]! calm:transition-none ${tile.cls}`}
              >
                <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
              </div>
            );
          })}

          <div className="col-span-full row-start-1 flex flex-col items-center pb-30 text-center transition-opacity duration-700 delay-500 group-data-[spread=false]:lg:opacity-0 calm:transition-none calm:opacity-100! lg:col-span-5 lg:col-start-3 lg:row-start-3 lg:justify-end lg:pb-0">
            <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} className="items-center" />
            <Reveal index={1}>
              <p className="mt-20 max-w-[620px] whitespace-pre-line text-description text-text-color/60">{data.intro}</p>
            </Reveal>
          </div>
        </div>

        <StatCards stats={data.stats} className="mt-100" />

        <Reveal>
          <p className="mt-50 text-description-3 text-text-color/60">{data.description}</p>
        </Reveal>
      </div>
    </section>
  );
};

export default Together;
