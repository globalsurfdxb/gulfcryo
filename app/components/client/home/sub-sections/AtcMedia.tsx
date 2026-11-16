"use client";

import { useState } from "react";
import Image from "next/image";
import { atcData } from "../data";
import StepProgress from "./StepProgress";

type Props = {
  steps: typeof atcData.steps;
};

const AtcMedia = ({ steps }: Props) => {
  const [current, setCurrent] = useState(0);

  return (
    <div className="relative aspect-817/604 overflow-hidden rounded-[10px] bg-primary">
      {steps.map((step, i) => (
        <Image
          key={step.label}
          src={step.image}
          alt={i === current ? step.alt : ""}
          aria-hidden={i !== current}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className={`object-cover transition-opacity duration-700 ease-out ${i === current ? "opacity-100" : "opacity-0"}`}
        />
      ))}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(174.85deg,rgba(54,89,137,0)_45.74%,#132942_92.27%),linear-gradient(242.4deg,rgba(0,0,0,0)_44.39%,rgba(19,41,66,0.8)_90.67%),linear-gradient(189.14deg,rgba(0,0,0,0)_57.5%,rgba(19,41,66,0.672)_88.54%)]"
      />

      <div className="absolute inset-x-0 bottom-0 px-40 pb-30 3xl:pb-8">
        <StepProgress steps={steps.map((s) => s.label)} current={current} onChange={setCurrent} />
      </div>
    </div>
  );
};

export default AtcMedia;
