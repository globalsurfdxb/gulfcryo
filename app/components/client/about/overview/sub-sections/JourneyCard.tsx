"use client";

import Image from "next/image";
import { journeyData } from "../data";

type Props = (typeof journeyData.slides)[number] & {
  active: boolean;
  onActivate: () => void;
};

const JourneyCard = ({ title, text, image, active, onActivate }: Props) => {
  return (
    <div
      onPointerEnter={onActivate}
      onClick={onActivate}
      className="relative isolate flex aspect-973/581 flex-col justify-end overflow-hidden rounded-[10px] text-white max-md:aspect-4/5"
    >
      <Image src={image} alt="" fill sizes="(min-width: 1024px) 55vw, 85vw" className="-z-20 object-cover" />

      <span
        aria-hidden="true"
        className={`absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(28,28,28,0)_0%,#1C1C1C_100%)] transition-opacity duration-500 ease-out ${active ? "opacity-0" : "opacity-100"}`}
      />
      <span
        aria-hidden="true"
        className={`absolute inset-0 -z-10 bg-[linear-gradient(185.93deg,rgba(54,89,137,0.4)_22.12%,#132942_95.29%)] transition-opacity duration-500 ease-out ${active ? "opacity-100" : "opacity-0"}`}
      />

      <div className="px-40 pb-40">
        <h3 className="text-subtitle">{title}</h3>
        <div
          className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        >
          <div className="overflow-hidden">
            <p className="pt-20 text-description text-white">{text}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JourneyCard;
