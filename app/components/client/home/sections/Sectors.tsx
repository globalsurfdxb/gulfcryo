"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { sectorsData } from "../data";
import SectionTitle from "@/app/components/common/SectionTitle";
import CommonButton from "@/app/components/common/CommonButton";
import ArrowIcon from "@/app/components/common/ArrowIcon";

type Props = {
  data: typeof sectorsData;
};

const Sectors = ({ data }: Props) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = data.sectors[activeIndex];

  return (
    <section className="relative isolate overflow-hidden bg-[#132942] xl:min-h-[min(50.1vw,952px)]">
      {data.sectors.map((sector, i) => (
        <Image
          key={sector.name}
          src={sector.image}
          alt=""
          fill
          sizes="100vw"
          loading={i === 0 ? "eager" : "lazy"}
          className={`-z-20 object-cover transition-opacity duration-700 ease-out ${i === activeIndex ? "opacity-100" : "opacity-0"}`}
        />
      ))}

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(232.34deg,rgba(54,89,137,0)_36.28%,rgba(19,41,66,0.8)_86.99%),linear-gradient(0deg,rgba(0,0,0,0.3),rgba(0,0,0,0.3)),linear-gradient(252.69deg,rgba(0,0,0,0)_0%,#000000_100%)]"
      />

      <div className="container flex flex-col xl:min-h-[min(50.1vw,952px)] xl:flex-row">
        {/* left: title + sector tabs */}
        <div className="relative flex flex-col justify-between gap-200 py-130 3xl:w-[53.6%] max-3xl:pr-30">
          <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} light />

          <ul className="grid gap-x-50 3xl:gap-x-12 gap-y-50 sm:grid-flow-col sm:grid-cols-[auto_auto] sm:grid-rows-5 sm:justify-start">
            {data.sectors.map((sector, i) => {
              const isActive = i === activeIndex;
              return (
                <li key={sector.name}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(i)}
                    onFocus={() => setActiveIndex(i)}
                    onClick={() => setActiveIndex(i)}
                    aria-pressed={isActive}
                    className={`flex cursor-pointer items-center gap-3.75 text-left text-22 uppercase leading-[1.272727272727] tracking-[0.01636em] text-white`}
                  >
                    {/* inactive: icon 50% + text white/50, and the pair wrapped at 60% */}
                    <span className={`flex items-center gap-3.75 transition-opacity duration-400 ${isActive ? "opacity-100" : "opacity-60"}`}>
                      <Image
                        src={sector.icon}
                        alt=""
                        width={24}
                        height={24}
                        className={`size-6 shrink-0 transition-opacity duration-400 ${isActive ? "opacity-100" : "opacity-50"}`}
                      />
                      {/* the invisible bold copy always reserves the bold width, so switching weight never resizes the columns */}
                      <span className="mr-[5px] grid">
                        <span aria-hidden="true" className="invisible col-start-1 row-start-1 font-museo-sans-700">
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
                </li>
              );
            })}
          </ul>

          {/* separator: full section height, fading out at the top and bottom */}
          <span
            aria-hidden="true"
            className="absolute inset-y-0 right-0 hidden w-px bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.7)_50%,rgba(255,255,255,0)_100%)] xl:block"
          />
        </div>

        {/* right: buttons + active sector details */}
        <div className="flex flex-1 flex-col justify-between gap-60 pl-60 min-[1900px]:pl-[72px] py-135 text-white">
          <div className="flex flex-wrap gap-2.5">
            {data.buttons.map((button) => (
              <CommonButton key={button.label} label={button.label} href={button.href} variant={button.variant} />
            ))}
          </div>

          {/* key remounts the block so each sector's details fade in */}
          <motion.div
            key={active.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            aria-live="polite"
          >
            <h3 className="text-subtitle-2">{active.name}</h3>
            {active.tags.length > 0 && (
              <ul className="mt-50 flex flex-wrap gap-x-[7px] gap-y-[6px] 3xl:mr-[36px]">
                {active.tags.map((tag) => (
                  <li key={tag} className="rounded-[10px] bg-[#E9E9E933] px-2.5 py-1 text-description-4 max-h-[32px]">
                    {tag}
                  </li>
                ))}
              </ul>
            )}
            {active.gases && (
              <p className="mt-40 border-t border-white/20 pt-40 3xl:mr-[36px] text-subtitle tracking-[-1%]">{active.gases}</p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Sectors;
