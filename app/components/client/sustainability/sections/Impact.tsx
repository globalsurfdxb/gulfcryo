"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import WipeImages from "@/app/components/common/WipeImages";
import { LINE, LINES } from "@/app/components/common/lineReveal";
import { useReduceMotion } from "@/app/components/common/motionMode";
import type { ImpactData } from "../types";

const BLEED = "calc((100vw - 100cqw) / 2)";

const Impact = ({ data }: { data: ImpactData }) => {
  const { items } = data;
  const [index, setIndex] = useState(0);
  const [armed, setArmed] = useState(false);
  const reduceMotion = useReduceMotion();
  const item = items[index];
  const photos = useMemo(() => items.map(({ image, imageAlt }) => ({ src: image, alt: imageAlt })), [items]);
  const swap = reduceMotion ? {} : { variants: LINES, initial: "hidden", animate: "shown", exit: "gone" };

  return (
    <section onPointerEnter={() => setArmed(true)} className="relative isolate overflow-hidden text-white">
      <Image src={data.background} alt="" aria-hidden="true" fill sizes="100vw" className="-z-3 object-cover" />

      <div className="container [container-type:inline-size]">
        <div className="grid lg:min-h-[calc(318px+29.84vw)] min-[1900px]:min-h-[885px] lg:grid-cols-[minmax(0,684fr)_minmax(0,916fr)]">
          <div className="relative flex flex-col justify-between gap-80 py-140 lg:pr-60">
            <div aria-hidden="true" style={{ left: `calc(-1 * ${BLEED})` }} className="absolute inset-y-0 right-0 -z-1 bg-[#1C1C1CCC] lg:border-r lg:border-white/30 max-lg:right-[calc(-1*(100vw-100cqw)/2)]" />
            <SectionTitle light lightFirst titleOne={data.titleOne} titleTwo={data.titleTwo} className="md:flex-row md:flex-wrap md:items-baseline md:gap-x-2" />

            <div role="tablist" aria-label={`${data.titleOne} ${data.titleTwo}`} className="grid justify-items-start gap-[36px]">
              {items.map((tab, i) => {
                const active = i === index;
                return (
                  <Reveal key={tab.label} index={i + 1}>
                    <button
                      type="button"
                      role="tab"
                      id={`impact-tab-${i}`}
                      aria-selected={active}
                      aria-controls="impact-panel"
                      onPointerEnter={() => setIndex(i)}
                      onFocus={() => setIndex(i)}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => setIndex(i)}
                      className={`group flex cursor-default items-center gap-[15px] text-left transition-colors duration-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white calm:transition-none ${active ? "text-white" : "text-white/50 hover:text-white"}`}
                    >
                      <Image src={tab.icon} alt="" aria-hidden="true" width={34} height={34} className={`size-[34px] shrink-0 transition-opacity duration-400 calm:transition-none ${active ? "opacity-100" : "opacity-60 group-hover:opacity-100"}`} />
                      <span className="font-museo-sans-300 text-30 leading-[130%] tracking-[0.012em]">{tab.label}</span>
                      <Image
                        src="/assets/icons/btn-arrow-right-primary.svg"
                        alt=""
                        aria-hidden="true"
                        width={24}
                        height={24}
                        className={`ml-[calc(var(--space-80)-15px)] size-6 shrink-0 brightness-0 invert min-[1900px]:ml-[72px] transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] calm:transition-none ${active ? "translate-x-0 opacity-100" : "-translate-x-[16px] opacity-0"}`}
                      />
                    </button>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <div id="impact-panel" role="tabpanel" aria-labelledby={`impact-tab-${index}`} className="relative flex flex-col justify-end py-140 lg:pl-[40px]">
            <div aria-hidden="true" style={{ right: `calc(-1 * ${BLEED})` }} className="absolute inset-y-0 -z-1 overflow-hidden max-lg:left-[calc(-1*(100vw-100cqw)/2)] lg:left-0">
              <WipeImages directional lazy={!armed} images={photos} active={index} sizes="(min-width: 1024px) 56vw, 100vw" className="size-full" />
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
