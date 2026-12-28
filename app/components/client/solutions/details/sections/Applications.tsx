"use client";

import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/free-mode";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import WipeImages from "@/app/components/common/WipeImages";
import { LINE, LINES } from "@/app/components/common/lineReveal";
import CommonButton from "@/app/components/common/CommonButton";
import { useReduceMotion } from "@/app/components/common/motionMode";
import type { SolutionApplications } from "../types";

const pad = (n: number) => String(n).padStart(2, "0");

const Applications = ({ data }: { data: SolutionApplications }) => {
  const { items } = data;
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const swiperRef = useRef<SwiperType | null>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReduceMotion();

  const item = items[index];

  const photos = useMemo(() => items.map((app) => ({ src: app.image, alt: "" })), [items]);
  const swap = reduceMotion ? {} : { variants: LINES, custom: 0.05, initial: "hidden", animate: "shown", exit: "gone" };

  const reveal = (i: number) => {
    const swiper = swiperRef.current;
    const tab = tabs.current[i];
    if (!swiper || !tab) return;
    const view = swiper.el.getBoundingClientRect();
    const box = tab.getBoundingClientRect();
    const nextLeft =
      nextRef.current?.getBoundingClientRect().left ?? view.right;
    const right = Math.min(view.right, nextLeft - 20);
    let shift = 0;
    if (box.left < view.left) shift = view.left - box.left;
    else if (box.right > right) shift = right - box.right;
    if (!shift) return;
    const target = Math.min(
      swiper.minTranslate(),
      Math.max(swiper.maxTranslate(), swiper.translate + shift),
    );
    swiper.translateTo(target, reduceMotion ? 0 : 500, false, false);
  };

  const select = (i: number) => {
    setIndex(i);
    reveal(i);
  };

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    const edge = { Home: 0, End: items.length - 1 }[e.key];
    if (step === undefined && edge === undefined) return;
    e.preventDefault();
    const next = edge ?? (index + step! + items.length) % items.length;
    select(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="relative isolate overflow-hidden py-140 text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-2">
        <WipeImages lazy effect="dissolve" next={hovered} images={photos} active={index} sizes="100vw" className="size-full" />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-1 bg-[#1C1C1C]/76"
      />

      <div className="container">
        <div className="flex items-end justify-between gap-30">
          <SectionTitle
            light
            titleOne={data.titleOne}
            titleTwo={data.titleTwo}
            className="md:flex-row md:flex-wrap md:items-baseline md:gap-x-2"
          />
          <Reveal index={1} className="shrink-0">
            <p aria-live="polite" className="text-24 tracking-[0.015em]">
              {pad(index + 1)}/{pad(items.length)}
            </p>
          </Reveal>
        </div>

        <Reveal index={1} className="mt-30 lg:mt-50">
          <div className="relative flex items-center">
            <div
              role="tablist"
              aria-label={`${data.titleOne} ${data.titleTwo}`}
              className="relative min-w-0 flex-1 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-white/30"
            >
              <Swiper
                modules={[FreeMode]}
                slidesPerView="auto"
                freeMode
                grabCursor
                watchSlidesProgress
                onSwiper={(s) => {
                  swiperRef.current = s;
                }}
                className="relative z-1 overflow-x-clip! overflow-y-visible!"
              >
                {items.map((app, i) => {
                  const active = i === index;
                  return (
                    <SwiperSlide
                      key={app.title}
                      className="w-auto! pr-70 last:pr-[100px]"
                    >
                      <button
                        ref={(el) => {
                          tabs.current[i] = el;
                        }}
                        type="button"
                        role="tab"
                        id={`application-tab-${i}`}
                        aria-selected={active}
                        aria-controls="application-panel"
                        tabIndex={active ? 0 : -1}
                        onClick={() => select(i)}
                        onPointerEnter={() => setHovered(i)}
                        onKeyDown={onTabKey}
                        className={`relative block cursor-pointer whitespace-nowrap pb-30 text-24 tracking-[0.015em] transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-[5px] after:origin-left after:bg-secondary after:transition-[scale] after:duration-400 after:ease-[cubic-bezier(0.65,0,0.35,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white calm:after:transition-none ${active ? "font-museo-sans-700 text-white after:scale-x-100" : "font-museo-sans-300 text-white/60 after:scale-x-0 hover:text-white"}`}
                      >
                        {app.title}
                      </button>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            </div>

            <button
              type="button"
              ref={nextRef}
              aria-label="Next application"
              onClick={() => {
                select((index + 1) % items.length);
                setHovered((index + 2) % items.length);
              }}
              onPointerEnter={() => setHovered((index + 1) % items.length)}
              className="absolute right-0 bottom-0 z-2 grid size-9 md:size-12 3xl:size-15 translate-y-1/2 cursor-pointer place-items-center rounded-full bg-secondary transition-[background-color,scale] duration-300 hover:bg-primary active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white calm:transition-none"
            >
              <Image
                src="/assets/icons/btn-arrow-right-primary.svg"
                alt=""
                width={25}
                height={24}
                className="block h-4 w-auto md:h-5 3xl:h-6 brightness-0 invert"
              />
            </button>
          </div>
        </Reveal>

        <Reveal index={2} className="mt-50 lg:mt-80">
          <div
            role="tabpanel"
            id="application-panel"
            aria-labelledby={`application-tab-${index}`}
          >
            <div className="grid gap-50 lg:grid-cols-[minmax(0,600px)_1fr] lg:gap-x-100 min-[1900px]:gap-x-[102px]">
              <div className="relative isolate aspect-9/10 overflow-hidden rounded-[10px] md:max-lg:aspect-4/3 lg:aspect-auto">
                <div className="absolute inset-0">
                  <WipeImages directional lazy next={hovered} images={photos} active={index} sizes="(min-width: 1024px) 600px, 100vw" className="size-full" />
                </div>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={item.title}
                  className="lg:max-w-[92%] py-[11px]"
                  {...swap}
                >
                  <motion.h3 variants={LINE} className="font-museo-sans-500 text-50 leading-[1.1] tracking-[0.006em]">
                    {item.title}
                  </motion.h3>
                  <motion.ul variants={LINE} className="mt-[15px] flex flex-wrap gap-[5px]">
                    {item.gases.map((gas) => (
                      <li
                        key={gas}
                        className="flex h-[calc(1lh+12px)] items-center rounded-full bg-white/15 px-20 text-24 leading-[1.3] tracking-[0.015em] text-white/80 min-[1900px]:h-[44px]"
                      >
                        <span className="text-trim">{gas}</span>
                      </li>
                    ))}
                  </motion.ul>
                  <motion.p variants={LINE} className="mt-30 text-description text-white/60">
                    {item.description}
                  </motion.p>

                  <motion.h4 variants={LINE} className="mt-40 font-museo-sans-700 text-30 leading-[130%] tracking-[0.012em]">
                    {data.benefitsLabel}
                  </motion.h4>
                  <ul className="mt-3.75 grid gap-[10px]">
                    {item.benefits.map((benefit) => (
                      <motion.li key={benefit} variants={LINE} className="flex items-start gap-2.5 lg:gap-20">
                        <Image
                          src={data.bullet}
                          alt=""
                          aria-hidden="true"
                          width={26}
                          height={25}
                          className="mt-px h-4 md:mt-[0.15em] w-auto shrink-0 lg:h-6"
                        />
                        <span className="text-description text-white/60">
                          {benefit}
                        </span>
                      </motion.li>
                    ))}
                  </ul>

                  <motion.h4 variants={LINE} className="mt-40 font-museo-sans-700 text-30 leading-[130%] tracking-[0.012em]">
                    {data.supplyModeLabel}
                  </motion.h4>
                  <motion.p variants={LINE} className="mt-3.75 text-description text-white/60">
                    {item.supplyMode}
                  </motion.p>

                  <motion.div variants={LINE} className="mt-50">
                    <CommonButton label={data.cta.label} href={data.cta.href} variant="outline" />
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Applications;
