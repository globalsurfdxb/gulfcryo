"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/free-mode";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import CommonButton from "@/app/components/common/CommonButton";
import { useReduceMotion } from "@/app/components/common/motionMode";
import type { SolutionApplications } from "../types";

const EASE = [0.16, 1, 0.3, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

const Applications = ({ data }: { data: SolutionApplications }) => {
  const { items } = data;
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const swiperRef = useRef<SwiperType | null>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReduceMotion();

  const item = items[index];

  const fade = reduceMotion
    ? {}
    : {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.6, ease: EASE },
      };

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
      <AnimatePresence initial={false}>
        <motion.div
          key={item.image}
          aria-hidden="true"
          className="absolute inset-0 -z-2"
          {...fade}
        >
          <Image
            src={item.image}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>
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
          <p aria-live="polite" className="shrink-0 text-24 tracking-[0.015em]">
            {pad(index + 1)}/{pad(items.length)}
          </p>
        </div>

        <Reveal index={1} className="mt-50">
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
              onClick={() => select((index + 1) % items.length)}
              className="absolute right-0 bottom-0 z-2 grid size-[60px] translate-y-1/2 cursor-pointer place-items-center rounded-full bg-secondary transition-[background-color,scale] duration-300 hover:bg-primary active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white calm:transition-none"
            >
              <Image
                src="/assets/icons/btn-arrow-right-primary.svg"
                alt=""
                width={25}
                height={24}
                className="block h-6 w-auto brightness-0 invert"
              />
            </button>
          </div>
        </Reveal>

        <Reveal index={2} className="mt-80">
          <div
            role="tabpanel"
            id="application-panel"
            aria-labelledby={`application-tab-${index}`}
          >
            <div className="grid gap-60 lg:grid-cols-[minmax(0,600px)_1fr] lg:gap-x-100 min-[1900px]:gap-x-[102px]">
              <div className="relative isolate aspect-[600/771] overflow-hidden rounded-[10px] max-lg:max-w-[600px] lg:aspect-auto">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={item.image}
                    className="absolute inset-0"
                    {...fade}
                  >
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 600px, 100vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={item.title}
                  className="max-w-[92%] py-[11px]"
                  {...fade}
                >
                  <h3 className="font-museo-sans-500 text-50 leading-[1.1] tracking-[0.006em]">
                    {item.title}
                  </h3>
                  <ul className="mt-[15px] flex flex-wrap gap-[5px]">
                    {item.gases.map((gas) => (
                      <li
                        key={gas}
                        className="flex items-center rounded-full bg-white/15 px-20 py-[6px] text-24 leading-[1.3] tracking-[0.015em] text-white/80 min-[1900px]:h-[44px] min-[1900px]:py-0"
                      >
                        {gas}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-30 text-description text-white/60">
                    {item.description}
                  </p>

                  <h4 className="mt-40 font-museo-sans-700 text-30 leading-[130%] tracking-[0.012em]">
                    {data.benefitsLabel}
                  </h4>
                  <ul className="mt-3.75 grid gap-[10px]">
                    {item.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-20">
                        <Image
                          src={data.bullet}
                          alt=""
                          aria-hidden="true"
                          width={26}
                          height={25}
                          className="mt-[0.15em] h-6 w-auto shrink-0"
                        />
                        <span className="text-description text-white/60">
                          {benefit}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <h4 className="mt-40 font-museo-sans-700 text-30 leading-[130%] tracking-[0.012em]">
                    {data.supplyModeLabel}
                  </h4>
                  <p className="mt-3.75 text-description text-white/60">
                    {item.supplyMode}
                  </p>

                  <CommonButton
                    label={data.cta.label}
                    href={data.cta.href}
                    variant="outline"
                    className="mt-50"
                  />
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
