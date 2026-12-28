"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import ArrowIcon from "@/app/components/common/ArrowIcon";
import type { GasesData } from "../types";

const PLACEMENT = [
  "sm:col-start-1 sm:row-start-1",
  "sm:col-start-1 sm:row-start-2",
  "sm:col-start-1 sm:row-start-3",
  "sm:col-start-1 sm:row-start-4",
  "sm:col-start-2 sm:row-start-2",
  "sm:col-start-2 sm:row-start-3",
  "sm:col-start-2 sm:row-start-4",
];

const Gases = ({ data }: { data: GasesData }) => {
  const [active, setActive] = useState(0);
  const [armed, setArmed] = useState(false);
  const arm = () => setArmed(true);

  return (
    <section className="relative isolate overflow-hidden text-white">
      {data.items.map((item, i) =>
        i === 0 || armed ? (
          <Image
            key={item.image}
            src={item.image}
            alt=""
            aria-hidden="true"
            fill
            sizes="100vw"
            className={`-z-30 object-cover transition-[opacity,scale] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] calm:transition-none ${active === i ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"}`}
          />
        ) : null,
      )}
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[#1C1C1CB3]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,0,0,0)_48.27%,rgba(0,0,0,0.9)_120.55%)]" />

      <div className="container py-140">
        <div className="flex flex-col gap-30 lg:flex-row lg:items-center lg:justify-between">
          <SectionTitle light lightFirst titleOne={data.titleOne} titleTwo={data.titleTwo} className="lg:flex-row lg:flex-wrap lg:items-baseline lg:gap-x-[0.3em]" />
          <Reveal index={1}>
            <p className="max-w-[622px] text-description text-white/80">{data.description}</p>
          </Reveal>
        </div>
        <hr className="mt-30 border-white/30" />

        <ul
          onPointerEnter={arm}
          onFocus={arm}
          className="mt-100 grid gap-y-40 lg:mt-180 min-[1900px]:mt-[182px] sm:grid-cols-[auto_auto] sm:grid-rows-4 sm:justify-start sm:gap-x-[min(230px,11.98vw)] lg:gap-y-60"
        >
          {data.items.map((item, i) => {
            const isActive = active === i;
            return (
              <li key={item.label} className={PLACEMENT[i]}>
                <Reveal index={i}>
                  <Link href={item.href} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} className="flex items-center gap-30 lg:gap-50 min-[1900px]:gap-[54px]">
                    <Image
                      src={item.icon}
                      alt=""
                      aria-hidden="true"
                      width={50}
                      height={50}
                      className={`size-10 shrink-0 transition-opacity duration-500 lg:size-[50px] ${isActive ? "opacity-100" : "opacity-50"}`}
                    />
                    <span className="relative grid text-subtitle uppercase">
                      <span className={`col-start-1 row-start-1 transition-colors duration-500 ${isActive ? "font-museo-sans-700 text-white" : "text-white/50"}`}>{item.label}</span>
                      <span aria-hidden="true" className="invisible col-start-1 row-start-1 font-museo-sans-700">
                        {item.label}
                      </span>
                      <ArrowIcon
                        className={`absolute top-1/2 left-full ml-70 w-6 -translate-y-1/2 transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] min-[1900px]:ml-[72px] calm:transition-none ${isActive ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0"}`}
                      />
                    </span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Gases;
