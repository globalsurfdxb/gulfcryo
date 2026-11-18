"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/app/components/common/ArrowIcon";
import { deliveryData } from "../data";

type Props = (typeof deliveryData.partners)[number] & {
  active: boolean;
  onActivate: () => void;
};

type Stat = Props["stats"][number];

// baseline-aligned on one line, centred when the label wraps to two
const StatRow = ({ stat, first }: { stat: Stat; first: boolean }) => {
  const labelRef = useRef<HTMLElement>(null);
  const [wraps, setWraps] = useState(false);

  useLayoutEffect(() => {
    const label = labelRef.current;
    if (!label) return;
    const check = () => setWraps(label.offsetHeight > parseFloat(getComputedStyle(label).fontSize) * 1.8);
    check();
    const observer = new ResizeObserver(check);
    observer.observe(label);
    return () => observer.disconnect(); 
  }, []);

  return (
    <div className={`flex gap-2.5 ${wraps ? "items-center" : "items-baseline"} ${first ? "" : "mt-3 md:mt-5 3xl:mt-6 border-t border-white/20 pt-3 md:pt-5 3xl:pt-6"}`}>
      <dt className="shrink-0 font-museo-sans-300 text-50 leading-[0.8]">{stat.value}</dt>
      <dd ref={labelRef} className="min-w-0 text-description leading-[-1%] line-clamp-2" title={stat.label}>
        {stat.label}
      </dd>
    </div>
  );
};


// below xl there's no hover, so every card shows its active state (max-xl overrides below)
const PartnerCard = ({ name, description, image, imageAlt, href, stats, footer, active, onActivate }: Props) => {
  return (
    <Link
      href={href}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      // overflow-clip keeps content min-height
      className="relative isolate flex flex-1 aspect-527/686 flex-col overflow-clip rounded-[10px] bg-cream-background"
    >
      {/* active background */}
      <span
        aria-hidden="true"
        className={`absolute inset-0 -z-10 bg-linear-to-b from-primary to-[#6181B4] transition-opacity duration-500 ${active ? "opacity-100" : "opacity-0 max-xl:opacity-100"}`}
      />

      {/* absolute image, so resizing never reflows */}
      <div className="absolute inset-x-0 top-0">
        <div
          className={`relative overflow-hidden rounded-[10px] transition-[padding] duration-500 ease-out ${active ? "pt-[48.39%]" : "pt-[63.95%] max-xl:pt-[48.39%]"}`}
        >
          <Image src={image} alt={imageAlt} fill className="object-cover" />
          {/* inactive shade */}
          <span
            aria-hidden="true"
            className={`absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_49.85%,rgba(0,0,0,0.2)_100%)] transition-opacity duration-500 ${active ? "opacity-0" : "opacity-100 max-xl:opacity-0"}`}
          />
        </div>
      </div>

      {/* image spacer */}
      <div aria-hidden="true" className="shrink-0 pt-[48.39%]" />

      {/* states share one grid cell */}
      <div className="grid flex-1">
        {/* inactive */}
        <div
          className={`col-start-1 row-start-1 flex flex-col px-30 pt-[calc(15.56%+var(--space-50))] pb-40 transition-opacity duration-300 ${active ? "opacity-0" : "opacity-100 delay-150 max-xl:opacity-0"}`}
        >
          <h3 className="text-subtitle text-text-color uppercase">{name}</h3>
          <p className="mt-[10px] text-description-3 text-text-color/60">{description}</p>
          <span className="mt-auto flex size-9 md:size-12 3xl:size-15 items-center justify-center rounded-full border border-secondary text-secondary">
            <ArrowIcon className="size-4 md:size-5 3xl:size-6.5 -rotate-45 text-primary" />
          </span>
        </div>

        {/* active */}
        <div
          className={`col-start-1 row-start-1 flex flex-col px-30 py-40 text-white transition-opacity duration-300 ${active ? "opacity-100 delay-150" : "opacity-0 max-xl:opacity-100"}`}
        >
          <div className="flex items-center justify-between gap-20">
            <h3 className="text-subtitle uppercase">{name}</h3>
            <span className="flex size-9 md:size-12 3xl:size-15 shrink-0 items-center justify-center rounded-full bg-secondary">
              <ArrowIcon className="size-4 md:size-5 3xl:size-6.5 -rotate-45" />
            </span>
          </div>

          <dl className="mt-40 md:mt-50 flex flex-col">
            {stats.map((stat, i) => (
              <StatRow key={stat.label} stat={stat} first={i === 0} />
            ))}
          </dl>

          {footer && (
            <div className="pt-50">
              <p className="rounded-[8px] bg-white/10 px-[17px] py-1 md:py-3 text-description text-white/80 leading-[-1%]" title={footer}>
                <span className="line-clamp-1">{footer}</span>
              </p>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

export default PartnerCard;
