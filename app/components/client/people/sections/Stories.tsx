"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import SectionTitle from "@/app/components/common/SectionTitle";
import NavButton from "@/app/components/common/NavButton";
import Reveal from "@/app/components/common/Reveal";
import styles from "@/app/components/common/Breathe.module.css";
import { CARD_HIDDEN, CARD_SHOWN, REVEAL_MARGIN, revealTransition } from "@/app/components/common/cardReveal";
import type { StoriesData } from "../types";

const BORDER =
  "before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:[mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)]";

const Stories = ({ data }: { data: StoriesData }) => {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const rowRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const revealed = useInView(sliderRef, { once: true, margin: REVEAL_MARGIN });

  const updateEdges = (s: SwiperType) => setEdges({ start: s.isBeginning, end: s.isEnd });

  const fitEnd = (s: SwiperType) => {
    const row = rowRef.current;
    if (!row) return;
    const after = Math.max(0, Math.round(s.width - row.clientWidth));
    if (s.params.slidesOffsetAfter === after) return;
    s.params.slidesOffsetAfter = after;
    s.update();
  };

  return (
    <section className="relative isolate overflow-x-clip py-140 text-white">
      <Image src={data.background} alt="" fill sizes="100vw" className="-z-30 object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[#1C1C1CCC]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <Image
          src="/assets/images/people/impact/bg.svg"
          alt=""
          width={1033}
          height={1142}
          className={`${styles.breathe} ${styles.more} absolute top-0 right-0 h-full w-auto max-w-none origin-right`}
        />
      </div>

      <div className="container">
        <div ref={rowRef} className="flex flex-col gap-30 md:flex-row md:items-center md:justify-between">
          <div>
            <SectionTitle light titleOne={data.titleOne} titleTwo={data.titleTwo} />
            <Reveal index={1}>
              <p className="mt-30 text-description-3 text-white/80">{data.description}</p>
            </Reveal>
          </div>
          <Reveal index={2} className="shrink-0">
            <div className="flex gap-2 sm:gap-2.5">
              <NavButton tone="light" direction="prev" onClick={() => swiper?.slidePrev()} disabled={edges.start} />
              <NavButton tone="light" direction="next" onClick={() => swiper?.slideNext()} disabled={edges.end} />
            </div>
          </Reveal>
        </div>

        <div ref={sliderRef} className="mt-30 lg:mt-50 mr-[calc(50%-50vw)]">
          <Swiper
            onSwiper={(s) => {
              setSwiper(s);
              fitEnd(s);
              updateEdges(s);
            }}
            onProgress={updateEdges}
            onResize={(s) => {
              fitEnd(s);
              updateEdges(s);
            }}
            grabCursor
            speed={800}
            slidesPerView="auto"
            spaceBetween={10}
            breakpoints={{ 1024: { spaceBetween: 20 } }}
            className="max-lg:overflow-visible!"
          >
            {data.items.map(({ shade = [31.78, 114.45], ...item }, i) => (
              <SwiperSlide key={item.name} className="w-[85vw]! md:w-[46vw]! xl:w-[min(28.28vw,543px)]!">
                <motion.div
                  className="origin-bottom"
                  initial={CARD_HIDDEN}
                  animate={revealed ? CARD_SHOWN : undefined}
                  transition={revealTransition(i)}
                >
                  <article
                    className={`group relative isolate flex aspect-[543/605] flex-col justify-end overflow-hidden rounded-[10px] p-30 before:p-[2px] before:bg-[linear-gradient(180deg,#AACDFF1A_0%,#73A6EE1A_100%)] ${BORDER}`}
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(min-width: 1280px) 543px, (min-width: 768px) 46vw, 85vw"
                      className="-z-20 object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 calm:transition-none"
                    />
                    <div
                      aria-hidden="true"
                      style={{ backgroundImage: `linear-gradient(180deg, rgba(0, 0, 0, 0) ${shade[0]}%, #000000 ${shade[1]}%)` }}
                      className="absolute inset-0 -z-10"
                    />
                    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-[65.29%] rounded-b-[10px] opacity-50 bg-[linear-gradient(207.4deg,rgba(0,0,0,0)_33.67%,rgba(26,35,47,0.2)_50.47%,rgba(53,70,94,0.4)_67.27%,rgba(79,105,141,0.6)_84.06%,rgba(106,140,188,0.8)_100.86%,#84AFEB_117.66%)]" />

                    <h3 className="font-museo-sans-500 text-30 leading-[1.3] tracking-[0.012em]">{item.name}</h3>
                    <p className="mt-[9px] font-museo-sans-500 text-15 leading-none tracking-[0.02em]">{item.role}</p>
                    <blockquote
                      className={`relative mt-20 flex min-h-[clamp(96px,7.69vw,146px)] min-[1900px]:mt-[23px] items-center rounded-[8px] bg-[#EBF4FF30] px-20 py-20 min-[1900px]:h-[146px] min-[1900px]:py-[15px] backdrop-blur-[30px]`}
                    >
                      <Image src="/assets/images/people/impact/card-border.svg" alt="" aria-hidden="true" fill unoptimized className="pointer-events-none" />
                      <p className="relative text-description tracking-[0.019em] text-white">&quot; {item.quote}&quot;</p>
                    </blockquote>
                  </article>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Stories;
