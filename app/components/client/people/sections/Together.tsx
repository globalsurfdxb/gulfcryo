"use client";

import { useRef, type CSSProperties } from "react";
import Image from "next/image";
import { useInView } from "motion/react";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import StatCards from "@/app/components/common/StatCards";
import TogetherStrip from "../sub-sections/TogetherStrip";
import type { TogetherData } from "../types";

const FROM = {
  middle: { clip: "inset(50% 50% 50% 50% round 10px)", dx: "0px", dy: "0px" },
  right: { clip: "inset(0% 0% 0% 100% round 10px)", dx: "40px", dy: "0px" },
  left: { clip: "inset(0% 100% 0% 0% round 10px)", dx: "-40px", dy: "0px" },
  top: { clip: "inset(0% 0% 100% 0% round 10px)", dx: "0px", dy: "-40px" },
};

const TILES = [
  { cls: "lg:col-start-1 lg:row-start-1 lg:aspect-[359/282]", ratio: "359/282", from: FROM.right, order: 2 },
  { cls: "lg:col-start-3 lg:row-start-1 lg:aspect-[223/282]", ratio: "223/282", from: FROM.right, order: 1 },
  { cls: "lg:col-start-5 lg:row-start-1 lg:aspect-[246/282]", ratio: "246/282", from: FROM.middle, order: 0 },
  { cls: "lg:col-start-7 lg:row-start-1 lg:aspect-[326/282]", ratio: "326/282", from: FROM.left, order: 1 },
  { cls: "lg:col-start-9 lg:row-span-3 lg:row-start-1", ratio: "359/548", from: FROM.left, order: 2 },
  { cls: "lg:col-start-1 lg:row-start-3 lg:aspect-[359/242]", ratio: "359/242", from: FROM.top, order: 3 },
];

const Together = ({ data }: { data: TogetherData }) => {
  const gridRef = useRef<HTMLDivElement>(null);
  const shown = useInView(gridRef, { once: true, amount: 0.3 });

  return (
    <section className="overflow-x-clip pt-50 pb-140 min-[1900px]:pt-[52px]">
      <div className="container [container-type:inline-size]">
        <div ref={gridRef} data-shown={shown} className="group lg:grid lg:grid-cols-[359fr_24fr_223fr_20fr_246fr_20fr_326fr_24fr_359fr] lg:grid-rows-[auto_1.5cqw_minmax(15.125cqw,auto)] min-[1900px]:grid-rows-[auto_1.5cqw_15.125cqw]">
          {data.images.map((image, i) => {
            const tile = TILES[i];
            return (
              <div
                key={image.src}
                style={{ "--dx": tile.from.dx, "--dy": tile.from.dy, "--clip": tile.from.clip, "--d": `${tile.order * 165}ms` } as CSSProperties}
                className={`relative max-lg:hidden translate-x-(--dx) translate-y-(--dy) overflow-hidden rounded-[10px] [clip-path:var(--clip)] transition-[translate,clip-path] delay-(--d) duration-1000 ease-[cubic-bezier(0.77,0,0.175,1)] group-data-[shown=true]:translate-0 group-data-[shown=true]:[clip-path:inset(0%_0%_0%_0%_round_10px)] calm:translate-0! calm:[clip-path:none]! calm:transition-none ${tile.cls}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="22vw"
                  className="scale-[1.35] object-cover transition-[scale] delay-(--d) duration-1700 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[shown=true]:scale-100 calm:scale-100! calm:transition-none"
                />
              </div>
            );
          })}

          <div className="flex flex-col lg:col-span-5 lg:col-start-3 lg:row-start-3 lg:items-center lg:justify-end lg:text-center">
            <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} className="lg:items-center" />
            <Reveal index={1}>
              <p className="mt-30 lg:mt-20 max-w-[620px] text-description lg:whitespace-pre-line text-text-color/60">{data.intro}</p>
            </Reveal>
          </div>
        </div>

        <TogetherStrip images={data.images} ratios={TILES.map((tile) => tile.ratio)} className="mt-50 lg:hidden" />

        <StatCards stats={data.stats} className="mt-50 lg:mt-100" />

        <Reveal>
          <p className="mt-50 text-description-3 text-text-color/60">{data.description}</p>
        </Reveal>
      </div>
    </section>
  );
};

export default Together;
