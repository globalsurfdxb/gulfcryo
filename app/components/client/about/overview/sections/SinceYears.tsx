"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { sinceYearsData } from "../data";
import SectionTitle from "@/app/components/common/SectionTitle";
import NavButton from "@/app/components/common/NavButton";
import Reveal from "@/app/components/common/Reveal";
import styles from "@/app/components/common/Breathe.module.css";

type Props = {
  data: typeof sinceYearsData;
};

const BEHIND = 1;
const AHEAD = 4;
const mod = (n: number, m: number) => ((n % m) + m) % m;

const SinceYears = ({ data }: Props) => {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const count = data.milestones.length;
  // running position, never wraps, so the years always slide the same way
  const [pos, setPos] = useState(0);
  const posRef = useRef(0);
  const driving = useRef(false);

  const moveTo = (next: number) => {
    posRef.current = next;
    setPos(next);
  };
  const drive = (slide: () => void) => {
    driving.current = true;
    slide();
    driving.current = false;
  };
  const step = (delta: 1 | -1) => {
    moveTo(posRef.current + delta);
    drive(() => (delta === 1 ? swiper?.slideNext() : swiper?.slidePrev()));
  };
  const jumpTo = (k: number) => {
    moveTo(k);
    drive(() => swiper?.slideToLoop(mod(k, count)));
  };
  const onSlideChange = (s: SwiperType) => {
    if (driving.current) return;
    const current = mod(posRef.current, count);
    if (s.realIndex === current) return;
    let delta = mod(s.realIndex - current, count);
    if (delta > count / 2) delta -= count;
    moveTo(posRef.current + delta);
  };

  const settle = (s: SwiperType) => {
    const current = mod(posRef.current, count);
    if (s.realIndex !== current) drive(() => s.slideToLoop(current));
  };

  const years = Array.from({ length: BEHIND + AHEAD + 1 }, (_, i) => pos - BEHIND + i);

  return (
    <section className="relative isolate overflow-x-clip bg-primary py-140 text-white">
      <Image
        src={data.shape}
        alt=""
        width={835}
        height={838}
        aria-hidden="true"
        className={`${styles.breathe} ${styles.more} pointer-events-none absolute top-0 left-0 -z-10 w-[min(43.5vw,835px)] origin-top-left`}
      />

      <div className="container">
        <div className="flex flex-col gap-30 md:flex-row md:items-end md:justify-between">
          <SectionTitle light titleOne={data.titleOne} titleTwo={data.titleTwo} />
          <Reveal index={1} className="shrink-0">
            <div className="flex gap-2 sm:gap-2.5">
              <NavButton tone="light" direction="prev" onClick={() => step(-1)} />
              <NavButton tone="light" direction="next" onClick={() => step(1)} />
            </div>
          </Reveal>
        </div>

        <Reveal index={2} className="mt-30 lg:mt-80">
          <div className="relative mr-[calc(50%-50vw)] [clip-path:inset(-20px_0_-20px_-6px)]">
            <span aria-hidden="true" className="absolute right-0 bottom-4 left-0 h-px bg-white" />
            {/* fixed height so the line never moves while labels resize */}
            <ol className="relative h-[calc(max(var(--text-50)*0.75,var(--text-30)*1.3)+48px)] [--step:70vw] md:[--step:50vw] lg:[--step:min(33.55vw,644px)]">
              {years.map((k) => {
                const offset = k - pos;
                const milestone = data.milestones[mod(k, count)];
                const isActive = offset === 0;
                return (
                  <li
                    key={k}
                    aria-hidden={offset < 0 || undefined}
                    style={{ translate: `calc(${offset} * var(--step))` }}
                    className={`absolute bottom-0 left-0 w-(--step) transition-[translate,opacity] duration-800 ease-[cubic-bezier(0.65,0,0.35,1)] ${offset < 0 ? "pointer-events-none opacity-0" : "opacity-100"}`}
                  >
                    <button
                      type="button"
                      onClick={() => jumpTo(k)}
                      tabIndex={offset < 0 ? -1 : undefined}
                      aria-current={isActive ? "step" : undefined}
                      className={`group flex cursor-pointer flex-col items-start transition-[gap] duration-500 ${isActive ? "gap-[15px]" : "gap-0"}`}
                    >
                      <span className="flex h-[max(calc(var(--text-50)*0.75),calc(var(--text-30)*1.3))] items-end">
                        <span
                          className={`transition-[font-size,color] duration-500 ${isActive ? "text-trim font-museo-sans-500 text-50 leading-[1.2] text-white" : "font-museo-sans-300 text-30 leading-[1.3] text-white/60 group-hover:text-white"}`}
                        >
                          {milestone.year}
                        </span>
                      </span>
                      <span
                        // rest: the 20px dot sits 6.5px inside its box, so the box overlaps the label by 0.5px for a 6px gap
                        className={`flex size-[33px] items-center justify-center rounded-full border-[1.5px] transition-[border-color,background-color,margin] duration-500 ${isActive ? `border-white bg-primary ${styles.pulse}` : "-mt-[0.5px] border-transparent"}`}
                      >
                        <span
                          className={`rounded-full bg-secondary transition-[width,height,translate] duration-500 ${isActive ? "size-[25px]" : "size-5 -translate-x-[6.5px]"}`}
                        />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </Reveal>

        <Reveal index={3} className="mt-50 lg:mt-60">
          <Swiper
            onSwiper={setSwiper}
            onSlideChange={onSlideChange}
            onSlideChangeTransitionEnd={settle}
            loop
            loopPreventsSliding={false}
            speed={800}
            slidesPerView={1}
            spaceBetween={10}
            breakpoints={{ 1024: { spaceBetween: 30 } }}
            grabCursor
          >
            {data.milestones.map((milestone) => (
              <SwiperSlide key={milestone.year}>
                <div className="grid gap-30 lg:grid-cols-[minmax(0,922fr)_minmax(0,648fr)] lg:items-center">
                  <div className="relative aspect-3/2 overflow-hidden md:aspect-922/476 rounded-[10px]">
                    <Image src={milestone.image} alt={milestone.imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="rounded-[10px] border border-white/20 bg-[linear-gradient(90deg,rgba(255,255,255,0.1)_0%,rgba(255,255,255,0.02)_100%)] px-40 py-40 lg:max-w-[588px]">
                    <h3 className="text-subtitle">{milestone.title}</h3>
                    <p className="mt-[6px] text-description text-white/80">{milestone.text}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
      </div>
    </section>
  );
};

export default SinceYears;
