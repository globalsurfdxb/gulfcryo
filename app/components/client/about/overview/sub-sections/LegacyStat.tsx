"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import Figure from "@/app/components/common/Figure";
import Reveal from "@/app/components/common/Reveal";
import { legacyData } from "../data";

type Props = {
  stat: (typeof legacyData.stats)[number];
  index: number;
};

const LegacyStat = ({ stat, index }: Props) => {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });

  return (
    <li ref={ref} className="border-b border-border-color pt-40 pb-50 first:pt-0 last:border-b-0 last:pb-0">
      <Reveal index={index} className="grid gap-20 lg:grid-cols-[minmax(0,0.898fr)_minmax(0,1fr)] lg:gap-30">
        <p className="hero-title leading-[100%] text-primary min-[1900px]:leading-[108px]">
          <Figure value={stat.value} play={inView} />
        </p>
        <div>
          <h2 className="text-subtitle text-text-color">{stat.title}</h2>
          <p className="mt-1.5 lg:mt-20 font-museo-sans-100 text-24 leading-[130%] text-text-color/60 max-w-[23ch]">{stat.text}</p>
        </div>
      </Reveal>
    </li>
  );
};

export default LegacyStat;
