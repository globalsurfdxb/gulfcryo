"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import { useReduceMotion } from "@/app/components/common/motionMode";
import type { SolutionServices } from "../types";

const EASE = [0.16, 1, 0.3, 1] as const;

const Services = ({ data }: { data: SolutionServices }) => {
  const { items } = data;
  const [index, setIndex] = useState(0);
  const reduceMotion = useReduceMotion();
  const item = items[index];

  return (
    <section className="py-140">
      <div className="container">
        <div className="grid items-end gap-60 lg:grid-cols-[minmax(0,1fr)_58%] lg:gap-x-100 min-[1900px]:grid-cols-[minmax(0,1fr)_929px]">
          <div>
            <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} />
            <Reveal index={1}>
              <ul className="mt-50">
                {items.map((service, i) => {
                  const active = i === index;
                  return (
                    <li key={service.title} className="group/item border-b border-[#1C1C1C4D]">
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() => setIndex(i)}
                        onMouseEnter={() => setIndex(i)}
                        onFocus={() => setIndex(i)}
                        className="group flex w-full cursor-pointer items-center justify-between gap-20 pt-30 pb-[26px] text-left group-first/item:pt-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        <span className="font-museo-sans-300 text-30 leading-[130%] tracking-[0.012em] text-text-color">{service.title}</span>
                        <Image
                          src="/assets/icons/btn-arrow-right-primary.svg"
                          alt=""
                          aria-hidden="true"
                          width={24}
                          height={24}
                          className={`block size-6 shrink-0 object-contain transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] calm:transition-none ${active ? "translate-x-0 opacity-100" : "-translate-x-[16px] opacity-0"}`}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>

          <Reveal index={2} className="lg:mt-60 min-[1900px]:mt-[62px]">
            <div className="relative isolate aspect-[929/586] overflow-hidden rounded-[10px]">
              <AnimatePresence initial={false}>
                <motion.div
                  key={item.image}
                  className="absolute inset-0"
                  {...(reduceMotion ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.6, ease: EASE } })}
                >
                  <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Services;
