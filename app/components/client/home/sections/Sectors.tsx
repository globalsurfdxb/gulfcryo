"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { sectorsData } from "../data";
import SectionTitle from "@/app/components/common/SectionTitle";
import CommonButton from "@/app/components/common/CommonButton";
import ArrowIcon from "@/app/components/common/ArrowIcon";
import FadeImages from "@/app/components/common/FadeImages";
import Reveal from "@/app/components/common/Reveal";
import { LINE, LINES } from "@/app/components/common/lineReveal";
import {
  CARD_HIDDEN,
  CARD_SHOWN,
  REVEAL_MARGIN,
  revealTransition,
} from "@/app/components/common/cardReveal";

const RULE = {
  hidden: { scaleX: 0 },
  shown: { scaleX: 1, transition: { duration: 0.9, ease: [0.65, 0, 0.35, 1] as const } },
};

type Props = {
  data: typeof sectorsData;
};

const SectorsMobile = ({ data }: Props) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [progress, setProgress] = useState(0);
  const active = data.sectors[activeIndex];

  // same card reveal as the partner slider
  const sliderRef = useRef<HTMLDivElement>(null);
  const revealed = useInView(sliderRef, { once: true, margin: REVEAL_MARGIN });
  const reveal = (index: number) => ({
    initial: CARD_HIDDEN,
    animate: revealed ? CARD_SHOWN : undefined,
    transition: revealTransition(index),
  });

  const pick = (index: number) => {
    setActiveIndex(index);
    swiper?.slideTo(1);
  };

  return (
    <section className="overflow-x-clip xl:hidden">
      {/* below lg the slider runs to the screen edge (the section clips it, not the centred
          container); from lg the container clips it */}
      <div className="container lg:overflow-hidden">
        <div className="border-y border-border-color py-130">
          <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} />

          <div ref={sliderRef}>
            <Swiper
              onSwiper={setSwiper}
              onProgress={(_, p) => setProgress(p)}
              grabCursor
              speed={700}
              slidesPerView={1.0484}
              spaceBetween={10}
              breakpoints={{
                500: { slidesPerView: 1.15 },
                650: { slidesPerView: 1.2 },
                768: { slidesPerView: 1.4 },
                1024: { slidesPerView: 2 },
              }}
              className="mt-30 lg:mt-40 max-xl:!overflow-visible"
            >
              {/* card 1: sector grid over a fixed background photo */}
              <SwiperSlide className="h-auto!">
                <motion.div className="h-full origin-bottom" {...reveal(0)}>
                  <div className="relative isolate flex h-full flex-col justify-center overflow-hidden rounded-[10px] py-[13px] px-[11px] sm:p-30">
                    <Image
                      src="/assets/images/home/sectors/mobile-bg.jpg"
                      alt=""
                      fill
                      className="-z-20 object-cover"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 bg-black/70"
                    />

                    <ul className="grid grid-cols-2 gap-[5px]">
                      {data.sectors.map((sector, i) => (
                        <li key={sector.name}>
                          <button
                            type="button"
                            onClick={() => pick(i)}
                            aria-pressed={i === activeIndex}
                            className={`flex h-full min-h-[67px] w-full cursor-pointer flex-col items-start gap-[6px] md:gap-2.5 rounded-[7px] border bg-[linear-gradient(180deg,rgba(28,28,28,0.15)_0%,rgba(145,145,145,0.15)_100%)] p-2 text-left text-white backdrop-blur-[30px] transition-colors duration-400 ${i === activeIndex ? "border-white/50" : "border-white/10"}`}
                          >
                            <span className="flex size-[30px] items-center justify-center rounded-[5px] border-[0.5px] border-white/10 bg-white/15">
                              <Image
                                src={sector.icon}
                                alt=""
                                width={20}
                                height={20}
                                className="size-5"
                              />
                            </span>
                            <span className="text-[11px] sm:text-description leading-[1.2]">
                              {sector.name}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </SwiperSlide>

              {/* card 2: details of the picked sector */}
              <SwiperSlide className="h-auto!">
                <motion.div className="h-full origin-bottom" {...reveal(1)}>
                  <motion.div
                    key={active.name}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    aria-live="polite"
                    className="flex h-full flex-col rounded-[10px] bg-[#EEEEEE] p-3 sm:p-20 text-text-color"
                  >
                    <div className="relative aspect-317/150 overflow-hidden rounded-[7px]">
                      {/* card width per breakpoint: 1.05 / 1.3 / 2 slides per view */}
                      <Image
                        src={active.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 50vw, (min-width: 768px) 75vw, 95vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col pt-30">
                      <h3 className="font-museo-sans-300 text-[20px] sm:text-subtitle leading-[1.2]">
                        {active.name}
                      </h3>
                      {active.tags.length > 0 && (
                        <ul className="mt-2.5 md:mt-3 flex flex-wrap gap-[5px]">
                          {active.tags.map((tag) => (
                            <li key={tag.label}>
                              <Link
                                href={tag.href}
                                className="block cursor-pointer rounded-[7px] border border-transparent bg-text-color/10 px-[7px] py-[3px] text-[12px] leading-[1.3] transform-gpu will-change-transform [transition:transform_700ms_cubic-bezier(0.16,1,0.3,1),background-color_400ms_ease-out,border-color_400ms_ease-out] hover:-translate-y-[2px] hover:border-text-color/40 hover:bg-text-color/15 active:translate-y-0 active:[transition-duration:200ms] focus-visible:outline focus-visible:outline-1 focus-visible:outline-text-color/40"
                              >
                                {tag.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                      {active.gases && (
                        <p className="mt-auto border-t border-black/10 pt-2.5 text-[15px] leading-[1.3] pb-[28px]">
                          {active.gases}
                        </p>
                      )}
                    </div>
                  </motion.div>
                </motion.div>
              </SwiperSlide>
            </Swiper>
          </div>

          {/* progress: thumb slides with the track */}
          <Reveal index={2}>
            <div
              aria-hidden="true"
              className="mt-5 h-1 w-[90px] overflow-hidden rounded-full bg-black/10"
            >
              <span
                className="block h-full w-1/2 rounded-full bg-primary"
                style={{
                  transform: `translateX(${Math.min(Math.max(progress, 0), 1) * 100}%)`,
                }}
              />
            </div>
          </Reveal>

          {/* light background here, so the dark-text outline variant */}
          <Reveal index={3}>
            <div className="mt-40 flex flex-wrap gap-2.5">
              {data.buttons.map((button) => (
                <CommonButton
                  key={button.label}
                  label={button.label}
                  href={button.href}
                  variant="outline-dark"
                />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

const Sectors = ({ data }: Props) => (
  <>
    <SectorsDesktop data={data} />
    <SectorsMobile data={data} />
  </>
);

// xl+: hover list on the left, details on the right, over full-bleed sector photos
const SectorsDesktop = ({ data }: Props) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = data.sectors[activeIndex];
  const photos = useMemo(() => data.sectors.map((sector) => sector.image), [data.sectors]);

  return (
    <section className="relative isolate hidden overflow-hidden bg-[#132942] xl:block xl:min-h-svh">
      <FadeImages images={photos} active={activeIndex} sizes="100vw" className="absolute inset-0 -z-20" />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(232.34deg,rgba(54,89,137,0)_36.28%,rgba(19,41,66,0.8)_86.99%),linear-gradient(0deg,rgba(0,0,0,0.3),rgba(0,0,0,0.3)),linear-gradient(252.69deg,rgba(0,0,0,0)_0%,#000000_100%)]"
      />

      <div className="container flex flex-col xl:min-h-svh xl:flex-row">
        {/* left */}
        <div className="relative flex flex-col justify-between gap-200 py-130 3xl:w-[53.6%] max-3xl:pr-30">
          <SectionTitle
            titleOne={data.titleOne}
            titleTwo={data.titleTwo}
            light
          />

          <ul className="grid gap-x-50 3xl:gap-x-12 gap-y-50 sm:grid-flow-col sm:grid-cols-[auto_auto] sm:grid-rows-5 sm:justify-start">
            {data.sectors.map((sector, i) => {
              const isActive = i === activeIndex;
              return (
                <li key={sector.name}>
                  <Reveal index={i}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(i)}
                      onFocus={() => setActiveIndex(i)}
                      onClick={() => setActiveIndex(i)}
                      aria-pressed={isActive}
                      className={`flex cursor-pointer items-center gap-3.75 text-left text-22 uppercase leading-[1.272727272727] tracking-[0.01636em] text-white`}
                    >
                      <span
                        className={`flex items-center gap-3.75 transition-opacity duration-400 ${isActive ? "opacity-100" : "opacity-60"}`}
                      >
                        <Image
                          src={sector.icon}
                          alt=""
                          width={24}
                          height={24}
                          className={`size-6 shrink-0 transition-opacity duration-400 ${isActive ? "opacity-100" : "opacity-50"}`}
                        />
                        {/* bold copy reserves width */}
                        <span className="mr-[5px] grid">
                          <span
                            aria-hidden="true"
                            className="invisible col-start-1 row-start-1 font-museo-sans-700"
                          >
                            {sector.name}
                          </span>
                          <span
                            className={`col-start-1 row-start-1 transition-colors duration-400 ${isActive ? "font-museo-sans-700 text-white" : "font-museo-sans-300 text-white/50"}`}
                          >
                            {sector.name}
                          </span>
                        </span>
                      </span>
                      <ArrowIcon
                        className={`size-6 shrink-0 transition-[opacity,translate] duration-400 ${isActive ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0"}`}
                      />
                    </button>
                  </Reveal>
                </li>
              );
            })}
          </ul>

          {/* separator */}
          <span
            aria-hidden="true"
            className="absolute inset-y-0 right-0 hidden w-px bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.7)_50%,rgba(255,255,255,0)_100%)] xl:block"
          />
        </div>

        {/* right */}
        <div className="flex flex-1 flex-col justify-between gap-60 pl-60 min-[1900px]:pl-[72px] py-135 text-white">
          <Reveal>
            <div className="flex flex-wrap gap-2.5">
              {data.buttons.map((button) => (
                <CommonButton
                  key={button.label}
                  label={button.label}
                  href={button.href}
                  variant={button.variant}
                />
              ))}
            </div>
          </Reveal>

          <div aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={active.name} custom={0.05} variants={LINES} initial="hidden" animate="shown" exit="gone">
                <motion.h3 variants={LINE} className="-mb-[0.15em] pb-[0.15em] text-subtitle-2">{active.name}</motion.h3>
                {active.tags.length > 0 && (
                  <ul className="mt-50 flex flex-wrap gap-x-[7px] gap-y-[6px] 3xl:mr-[36px]">
                    {active.tags.map((tag) => (
                      <motion.li key={tag.label} variants={LINE}>
                        <Link
                          href={tag.href}
                          className="block cursor-pointer rounded-[10px] border border-transparent bg-[#E9E9E933] px-[9px] py-[3px] text-description-4 max-h-[32px] transform-gpu will-change-transform [transition:transform_700ms_cubic-bezier(0.16,1,0.3,1),background-color_400ms_ease-out,border-color_400ms_ease-out] hover:-translate-y-[2px] hover:border-white/70 hover:bg-white/25 active:translate-y-0 active:[transition-duration:200ms] focus-visible:outline focus-visible:outline-1 focus-visible:outline-white/60"
                        >
                          {tag.label}
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                )}
                {active.gases && (
                  <div className="relative mt-40 border-t border-transparent pt-40 3xl:mr-[36px]">
                    <motion.span aria-hidden="true" variants={RULE} className="absolute inset-x-0 -top-px h-px origin-left bg-white/20" />
                    <motion.p variants={LINE} className="text-subtitle tracking-[-1%]">{active.gases}</motion.p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sectors;
