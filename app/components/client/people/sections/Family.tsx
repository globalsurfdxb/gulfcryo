"use client";

import { useRef, type CSSProperties } from "react";
import Image from "next/image";
import { useInView } from "motion/react";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import type { FamilyData } from "../types";

const TILES = [
  { left: 157.5, top: 0, width: 233, height: 245 },
  { left: 400.5, top: 50.5, width: 482, height: 245.5 },
  { left: 0, top: 255, width: 390.5, height: 243.5 },
  { left: 400.5, top: 306, width: 236, height: 268.5 },
  { left: 646.5, top: 306, width: 236, height: 268.5 },
  { left: 45.5, top: 508.5, width: 345, height: 202.5 },
  { left: 400.5, top: 584.5, width: 236, height: 121.5 },
];

const BOX = { width: 882.5, height: 711 };
const ORDER = [1, 3, 0, 4, 2, 5, 6];
const pct = (value: number, total: number) => `${(value / total) * 100}%`;

const Family = ({ data }: { data: FamilyData }) => {
  const mosaicRef = useRef<HTMLDivElement>(null);
  const shown = useInView(mosaicRef, { once: true, amount: 0.3 });

  return (
    <section className="overflow-x-clip py-140">
      <div className="container flex flex-col gap-50 lg:flex-row lg:items-center lg:justify-between lg:gap-30">
        <div className="max-lg:contents lg:shrink-0">
          <div>
            <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} />
            <Reveal index={1}>
              <p className="mt-30 whitespace-pre-line text-description-3 text-text-color/60">{data.description}</p>
            </Reveal>
          </div>
          <Reveal index={2} className="max-lg:order-1">
            <a
              href={data.video || undefined}
              target={data.video ? "_blank" : undefined}
              rel={data.video ? "noopener noreferrer" : undefined}
              aria-disabled={!data.video}
              className="group inline-flex lg:mt-40 cursor-pointer items-center gap-20 font-museo-sans-500 text-18 uppercase leading-none text-text-color"
            >
              {data.videoLabel}
              <span className="relative flex size-[60px] items-center justify-center">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-secondary/10 opacity-0 transition-[scale,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.85] group-hover:opacity-100 group-focus-visible:scale-[1.85] group-focus-visible:opacity-100 calm:transition-none"
                />
                <span className="relative flex size-full items-center justify-center rounded-full bg-secondary transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-105 calm:transition-none">
                  <Image
                    src="/assets/images/people/impact/play.svg"
                    alt=""
                    aria-hidden="true"
                    width={25}
                    height={25}
                    className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[3px] calm:transition-none"
                  />
                </span>
              </span>
            </a>
          </Reveal>
        </div>

        <div
          ref={mosaicRef}
          data-shown={shown}
          className="group relative aspect-[882.5/711] w-full lg:w-[55.156%] lg:shrink-0"
        >
          {data.images.map((image, i) => {
            const tile = TILES[i];
            return (
              <div
                key={image.src}
                style={
                  {
                    left: pct(tile.left, BOX.width),
                    top: pct(tile.top, BOX.height),
                    width: pct(tile.width, BOX.width),
                    height: pct(tile.height, BOX.height),
                    "--i": ORDER[i],
                  } as CSSProperties
                }
                className="absolute overflow-hidden rounded-[10px] [clip-path:inset(100%_0_0_0_round_10px)] transition-[clip-path] delay-[calc(var(--i)*110ms)] duration-1200 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[shown=true]:[clip-path:inset(0_0_0_0_round_10px)] calm:[clip-path:none] calm:transition-none"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 26vw, 50vw"
                  className="scale-[1.18] object-cover transition-transform delay-[calc(var(--i)*110ms)] duration-1600 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[shown=true]:scale-100 calm:scale-100 calm:transition-none"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Family;
