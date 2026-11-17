"use client";

import { useState } from "react";
import Image from "next/image";
import { atcData } from "../data";
import StepProgress from "./StepProgress";
import styles from "./AtcMedia.module.css";

type Props = {
  steps: typeof atcData.steps;
};

const AtcMedia = ({ steps }: Props) => {
  const [current, setCurrent] = useState(0);
  // the step that was showing; it stays underneath while the new one wipes in over it
  const [previous, setPrevious] = useState<number | null>(null);

  const show = (index: number) => {
    if (index === current) return;
    setPrevious(current);
    setCurrent(index);
  };

  return (
    <div className="relative aspect-817/604 overflow-hidden rounded-[10px] bg-primary">
      {/* own stacking context, so the images' z-order never rises above the overlay and steps */}
      <div className="absolute inset-0 isolate">
        {steps.map((step, i) => {
          const role = i === current ? "current" : i === previous ? "previous" : "hidden";
          return (
            <Image
              key={step.label}
              src={step.image}
              alt={role === "current" ? step.alt : ""}
              aria-hidden={role !== "current"}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={`object-cover ${
                role === "current" ? `z-2 ${previous !== null ? styles.wipe : ""}` : role === "previous" ? "z-1" : "invisible"
              }`}
            />
          );
        })}
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(174.85deg,rgba(54,89,137,0)_45.74%,#132942_92.27%),linear-gradient(242.4deg,rgba(0,0,0,0)_44.39%,rgba(19,41,66,0.8)_90.67%),linear-gradient(189.14deg,rgba(0,0,0,0)_57.5%,rgba(19,41,66,0.672)_88.54%)]"
      />

      <div className="absolute inset-x-0 bottom-0 px-40 pb-30 3xl:pb-8">
        <StepProgress steps={steps.map((s) => s.label)} current={current} onChange={show} />
      </div>
    </div>
  );
};

export default AtcMedia;
