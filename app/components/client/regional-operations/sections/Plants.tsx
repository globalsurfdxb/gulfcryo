"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "motion/react";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import { LINE, LINES } from "@/app/components/common/lineReveal";
import WipeImages from "@/app/components/common/WipeImages";
import { useReduceMotion } from "@/app/components/common/motionMode";
import type { PlantsData } from "../types";

const OVERLAY =
  "bg-[linear-gradient(0deg,rgba(0,0,0,0)_59.4%,rgba(0,0,0,0.8)_112.62%),linear-gradient(180deg,rgba(0,0,0,0)_63.1%,#000000_100%),linear-gradient(0deg,rgba(28,28,28,0.8),rgba(28,28,28,0.8))]";

const OUT = [0.16, 1, 0.3, 1] as const;
const IN_OUT = [0.77, 0, 0.175, 1] as const;
const tabDelay = (i: number) => 0.1 + i * 0.16;
const TAB_RULE = {
  hidden: { scaleX: 0 },
  shown: { scaleX: 1, transition: { duration: 1.4, ease: IN_OUT } },
};
const TAB_PHOTO = {
  hidden: { clipPath: "inset(100% 0% 0% 0% round 20px)", y: 24 },
  shown: (i: number) => ({
    clipPath: "inset(0% 0% 0% 0% round 20px)",
    y: 0,
    transition: { duration: 0.9, ease: IN_OUT, delay: tabDelay(i) },
    transitionEnd: { clipPath: "none" },
  }),
};
const TAB_ZOOM = {
  hidden: { scale: 1.5 },
  shown: (i: number) => ({ scale: 1, transition: { duration: 1.4, ease: OUT, delay: tabDelay(i) + 0.1 } }),
};
const TAB_LINE = {
  hidden: { y: "110%", opacity: 0 },
  shown: (delay: number) => ({ y: "0%", opacity: 1, transition: { duration: 0.9, ease: OUT, delay } }),
};

const PlantText = ({ item, as: Title = "h3" }: { item: PlantsData["items"][number]; as?: "h3" | "div" }) => (
  <>
    <Title className="font-museo-sans-500 text-50 leading-[1.1]">
      {[item.title, item.region].map((line, i) => (
        <motion.span key={i} variants={LINE} className="block">
          {line}{" "}
        </motion.span>
      ))}
    </Title>
    <p className="mt-30 text-description text-white">
      {item.description.split("\n").map((line) => (
        <motion.span key={line} variants={LINE} className="block">
          {line}{" "}
        </motion.span>
      ))}
    </p>
  </>
);

const Plants = ({ data }: { data: PlantsData }) => {
  const [active, setActive] = useState(data.defaultIndex ?? 0);
  const reduce = Boolean(useReduceMotion());
  const plant = data.items[active];
  const [hovered, setHovered] = useState<number | null>(null);
  const originRef = useRef<HTMLElement | null>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const textIn = useInView(textRef, { once: true, margin: "0px 0px -12% 0px" });

  const tabsRef = useRef<HTMLDivElement>(null);
  const tabsIn = useInView(tabsRef, { once: true, margin: "0px 0px -8% 0px" });

  useEffect(() => {
    const list = tabsRef.current;
    const tab = list?.querySelectorAll<HTMLElement>("[role=tab]")[active];
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    const left = tab.getBoundingClientRect().left - list.getBoundingClientRect().left + list.scrollLeft;
    list.scrollTo({ left: left - 16, behavior: reduce ? "auto" : "smooth" });
  }, [active, reduce]);

  const photos = data.items.map((item) => ({ src: item.image, alt: "" }));

  return (
    <section className="relative isolate overflow-hidden bg-text-color py-140 text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-2">
        <WipeImages lazy effect="expand" expandFrom={originRef} next={hovered} images={photos} active={active} sizes="100vw" className="size-full" />
      </div>
      <div aria-hidden="true" className={`absolute inset-0 -z-1 ${OVERLAY}`} />

      <div className="container">
        <div className="flex flex-col gap-30 lg:flex-row lg:items-end lg:justify-between lg:gap-50">
          <SectionTitle light lightFirst titleOne={data.titleOne} titleTwo={data.titleTwo} className="md:flex-row md:flex-wrap md:items-baseline md:gap-x-[0.25em] md:text-60" />
          <Reveal index={1}>
            <p className="max-w-[500px] text-description text-white">{data.description}</p>
          </Reveal>
        </div>
        <hr className="mt-30 border-[#FFFFFF99]" />

        <div ref={textRef} className="mt-80 lg:mt-[calc(var(--space-180)-11px)]">
          <div className="grid">
            {data.items.map((item) => (
              <div key={item.title} aria-hidden="true" className="invisible col-start-1 row-start-1">
                <PlantText as="div" item={item} />
              </div>
            ))}
            <div aria-live="polite" className="col-start-1 row-start-1">
              <AnimatePresence mode="wait">
                <motion.div key={plant.title} variants={LINES} initial="hidden" animate={textIn ? "shown" : "hidden"} exit="gone">
                  <PlantText item={plant} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="mt-50 lg:mt-140 min-[1900px]:mt-[150px]">
          <div ref={tabsRef} role="tablist" aria-label={data.tabsLabel} className="-mx-[16px] overflow-x-auto overflow-y-hidden px-[16px] [scrollbar-width:none] xl:mx-0 xl:overflow-visible xl:px-0">
            <motion.div initial="hidden" animate={tabsIn ? "shown" : "hidden"} className="relative grid w-max min-w-full grid-cols-[repeat(4,auto)] justify-between gap-x-40 border-b border-transparent">
              <motion.span aria-hidden="true" variants={TAB_RULE} className="absolute inset-x-0 -bottom-px h-px origin-left bg-white/40" />
              {data.items.map((item, i) => {
                const selected = i === active;
                return (
                  <button
                    key={item.title}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onPointerEnter={() => setHovered(i)}
                    onFocus={() => setHovered(i)}
                    onClick={(event) => {
                      originRef.current = event.currentTarget.querySelector<HTMLElement>("[data-photo]");
                      setActive(i);
                    }}
                    className={`group relative flex cursor-pointer items-center gap-20 pb-[calc(var(--space-30)-3px)] text-left transition-opacity duration-300 calm:transition-none ${selected ? "opacity-100" : "opacity-40 hover:opacity-70 focus-visible:opacity-70"}`}
                  >
                    <motion.span data-photo="" custom={i} variants={TAB_PHOTO} className="relative size-[72px] shrink-0 overflow-hidden rounded-[10px] lg:size-[86px] lg:rounded-[20px] 3xl:size-[100px]">
                      <motion.span custom={i} variants={TAB_ZOOM} className="absolute inset-0">
                        <Image src={item.image} alt="" aria-hidden="true" fill sizes="200px" className="object-fill" />
                      </motion.span>
                      <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_30.34%,rgba(0,0,0,0.5)_100%)]" />
                    </motion.span>
                    <span className="whitespace-nowrap text-subtitle text-white">
                      {[item.title, item.tabRegion].map((line, l) => (
                        <span key={l} className="block overflow-hidden">
                          <motion.span custom={tabDelay(i) + 0.35 + l * 0.1} variants={TAB_LINE} className="block">
                            {line}{" "}
                          </motion.span>
                        </span>
                      ))}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-px z-1 h-[4px] min-[1900px]:-right-[32.65px] origin-left bg-secondary transition-transform duration-500 calm:transition-none ${selected && tabsIn ? "scale-x-100" : "scale-x-0"}`}
                    />
                  </button>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Plants;
