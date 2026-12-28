"use client";

import Image from "next/image";
import Figure from "@/app/components/common/Figure";
import { keyValueData } from "../data";
import styles from "./KeyValueCard.module.css";

type Props = (typeof keyValueData.cards)[number] & {
  active: boolean;
  play: boolean;
  onActivate: () => void;
};

const KeyValueCard = ({ value, still, title, text, image, icon, active, play, onActivate }: Props) => {
  return (
    <div
      onPointerEnter={onActivate}
      onClick={onActivate}
      className={`relative isolate flex min-h-[362px] flex-col md:min-h-[450px] max-lg:h-full lg:aspect-392/621 lg:min-h-0 overflow-hidden rounded-[10px] text-white ${active ? styles.active : ""}`}
    >
      <Image src={image} alt="" fill sizes="(min-width: 1280px) 25vw, (min-width: 768px) 40vw, 85vw" className="-z-20 object-cover" />

      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[#1C1C1CD9]" />
      <span aria-hidden="true" className={styles.fill} />

      <div className="flex justify-end border-b border-white/30 px-40 xl:max-[1439px]:px-30 pt-40 pb-6">
        <Image src={icon} alt="" width={48} height={48} className="size-9 md:size-10 3xl:size-12" />
      </div>

      <div className="flex flex-1 flex-col px-40 xl:max-[1439px]:px-30 pt-20 pb-40">
        <p className="hero-title leading-[120%]">
          <Figure value={value} play={play} still={still} />
        </p>
        <h3 className="mt-auto whitespace-pre-line font-museo-sans-500 text-50 tracking-[-0.01em] leading-[1.1]">{title}</h3>
        <p className="mt-20 text-description text-white">{text}</p>
      </div>
    </div>
  );
};

export default KeyValueCard;
