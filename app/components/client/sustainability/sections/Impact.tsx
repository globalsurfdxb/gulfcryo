"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import WipeImages from "@/app/components/common/WipeImages";
import StackedPanel from "@/app/components/common/StackedPanel";
import useStackedTabs from "@/app/components/common/useStackedTabs";
import { LINE, LINES } from "@/app/components/common/lineReveal";
import { useReduceMotion } from "@/app/components/common/motionMode";
import type { ImpactData } from "../types";

const BLEED = "calc((100vw - 100cqw) / 2)";

const Impact = ({ data }: { data: ImpactData }) => {
  const { items } = data;
  const { activeIndex: index, setActiveIndex: setIndex, hover } = useStackedTabs("impact");
  const [armed, setArmed] = useState(false);
  const reduceMotion = useReduceMotion();
  const item = items[index];
  const photos = useMemo(() => items.map(({ image, imageAlt }) => ({ src: image, alt: imageAlt })), [items]);
  const swap = reduceMotion ? {} : { variants: LINES, initial: "hidden", animate: "shown", exit: "gone" };

  return (
    <section onPointerEnter={() => setArmed(true)} className="relative isolate overflow-hidden text-white">
      <Image src={data.background} alt="" aria-hidden="true" fill sizes="100vw" className="-z-3 object-cover max-lg:hidden" />
      <div aria-hidden="true" className="absolute inset-0 -z-2 lg:hidden">
        <WipeImages directional lazy={!armed} images={photos} active={index} sizes="100vw" className="size-full" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(28,28,28,0.82)_0%,rgba(28,28,28,0.62)_100%)]" />
      </div>

      <div className="container [container-type:inline-size]">
        <div className="grid lg:min-h-[calc(318px+29.84vw)] min-[1900px]:min-h-[885px] lg:grid-cols-[minmax(0,684fr)_minmax(0,916fr)]">
          <div className="relative flex flex-col justify-between gap-30 lg:gap-80 py-140 lg:pr-60">
            <div aria-hidden="true" style={{ left: `calc(-1 * ${BLEED})` }} className="absolute inset-y-0 right-0 -z-1 border-r border-white/30 bg-[#1C1C1CCC] max-lg:hidden" />
            <SectionTitle light lightFirst titleOne={data.titleOne} titleTwo={data.titleTwo} className="md:flex-row md:flex-wrap md:items-baseline md:gap-x-2" />

            <div role="tablist" aria-label={`${data.titleOne} ${data.titleTwo}`} className="grid [overflow-anchor:none] lg:justify-items-start lg:gap-[36px]">
              {items.map((tab, i) => {
                const active = i === index;
                return (
                  <Reveal key={tab.label} index={i + 1} className="max-lg:border-b max-lg:border-white/30 max-lg:first:border-t">
                    <button
                      type="button"
                      role="tab"
                      id={`impact-tab-${i}`}
                      aria-selected={active}
                      aria-controls={`impact-panel impact-panel-${i}`}
                      onPointerEnter={(event) => hover(event, i)}
                      onFocus={() => setIndex(i)}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => setIndex(i)}
                      className={`group flex cursor-pointer items-center gap-[15px] text-left max-lg:w-full max-lg:py-30 lg:cursor-default transition-colors duration-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white calm:transition-none ${active ? "text-white" : "text-white/50 hover:text-white"}`}
                    >
                      <Image src={tab.icon} alt="" aria-hidden="true" width={34} height={34} className={`size-[34px] shrink-0 transition-opacity duration-400 calm:transition-none ${active ? "opacity-100" : "opacity-60 group-hover:opacity-100"}`} />
                      <span className="font-museo-sans-300 text-30 leading-[130%] tracking-[0.012em]">{tab.label}</span>
                      <Image
                        src="/assets/icons/btn-arrow-right-primary.svg"
                        alt=""
                        aria-hidden="true"
                        width={24}
                        height={24}
                        className={`ml-auto size-6 lg:ml-[calc(var(--space-80)-15px)] shrink-0 brightness-0 invert min-[1900px]:ml-[72px] transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] calm:transition-none ${active ? "translate-x-0 opacity-100" : "-translate-x-[16px] opacity-0"}`}
                      />
                    </button>

                    <StackedPanel prefix="impact" index={i} active={active}>
                      <div className="pb-30 pl-[49px]">
                        <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 font-museo-sans-300">
                          <span className="text-[44px] leading-none md:text-[56px]">{tab.value}</span>
                          <span className="text-description-3 text-white/80">{tab.unit}</span>
                        </p>
                        <p className="mt-2.5 max-w-[60ch] text-description text-white/70">{tab.description}</p>
                      </div>
                    </StackedPanel>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <div id="impact-panel" role="tabpanel" aria-labelledby={`impact-tab-${index}`} className="relative flex flex-col justify-end py-140 pl-[40px] max-lg:hidden">
            <div aria-hidden="true" style={{ right: `calc(-1 * ${BLEED})` }} className="absolute inset-y-0 left-0 -z-1 overflow-hidden">
              <WipeImages directional lazy={!armed} images={photos} active={index} sizes="56vw" className="size-full" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_50.06%,#000000_111.47%)]" />
            </div>

            <Reveal index={1}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={item.label} {...swap}>
                  <motion.p variants={LINE} className="font-museo-sans-300 text-90 leading-none">{item.value}</motion.p>
                  <motion.p variants={LINE} className="mt-[5px] font-museo-sans-300 text-30 leading-[130%] tracking-[0.012em]">{item.unit}</motion.p>
                  <motion.p variants={LINE} className="mt-40 max-w-[745px] text-description text-white/80">{item.description}</motion.p>
                </motion.div>
              </AnimatePresence>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;
