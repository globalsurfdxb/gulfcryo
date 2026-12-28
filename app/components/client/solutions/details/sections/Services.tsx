"use client";

import { useMemo } from "react";
import Image from "next/image";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import WipeImages from "@/app/components/common/WipeImages";
import StackedPanel from "@/app/components/common/StackedPanel";
import useStackedTabs from "@/app/components/common/useStackedTabs";
import type { SolutionServices } from "../types";

const Services = ({ data }: { data: SolutionServices }) => {
  const { items } = data;
  const { activeIndex: index, setActiveIndex: setIndex, hover, select } = useStackedTabs("services");
  const photos = useMemo(() => items.map(({ image, imageAlt }) => ({ src: image, alt: imageAlt })), [items]);

  return (
    <section className="py-140">
      <div className="container">
        <div className="grid items-end gap-50 lg:grid-cols-[minmax(0,1fr)_58%] lg:gap-x-100 min-[1900px]:grid-cols-[minmax(0,1fr)_929px]">
          <div>
            <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} />
            <ul className="mt-30 lg:mt-50 [overflow-anchor:none]">
              {items.map((service, i) => {
                const active = i === index;
                return (
                  <li key={service.title} className="group/item">
                    <Reveal index={i} className="border-b border-[#1C1C1C4D] max-lg:group-first/item:border-t">
                      <button
                        type="button"
                        id={`services-tab-${i}`}
                        aria-pressed={active}
                        aria-controls={`services-panel-${i}`}
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={(event) => select(event.currentTarget, i)}
                        onPointerEnter={(event) => hover(event, i)}
                        onFocus={() => setIndex(i)}
                        className="group flex w-full scroll-mt-(--header-h) cursor-pointer items-center justify-between gap-20 pt-30 pb-[26px] text-left lg:cursor-default lg:group-first/item:pt-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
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

                      <StackedPanel role="group" prefix="services" index={i} active={active} image={service.image} imageAlt={service.imageAlt} photoClassName="mb-30 aspect-[929/586]" />
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>

          <Reveal index={2} className="max-lg:hidden lg:mt-60 min-[1900px]:mt-[62px]">
            <WipeImages images={photos} active={index} sizes="58vw" className="aspect-[929/586] rounded-[10px]" />
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Services;
