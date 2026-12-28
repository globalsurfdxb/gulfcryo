"use client";

import { useMemo } from "react";
import Image from "next/image";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import ClipReveal from "@/app/components/common/ClipReveal";
import WipeImages from "@/app/components/common/WipeImages";
import StackedPanel from "@/app/components/common/StackedPanel";
import useStackedTabs from "@/app/components/common/useStackedTabs";
import type { WhyChooseData } from "../types";

const WhyChoose = ({ data }: { data: WhyChooseData }) => {
  const { activeIndex, setActiveIndex, hover, select } = useStackedTabs("why-choose");
  const photos = useMemo(() => data.items.map(({ image, imageAlt }) => ({ src: image, alt: imageAlt })), [data.items]);

  return (
    <section className="overflow-x-clip py-140">
      <div className="container [container-type:inline-size]">
        <div className="flex flex-col gap-30 lg:pb-[3px] lg:flex-row lg:items-end lg:justify-between lg:gap-50">
          <SectionTitle lightFirst titleOne={data.titleOne} titleTwo={data.titleTwo} className="md:flex-row md:flex-wrap md:items-baseline md:gap-x-[0.25em] md:text-60" />
          <Reveal index={1}>
            <p className="max-w-[608px] lg:max-xl:max-w-[460px] text-description text-text-color/60">{data.description}</p>
          </Reveal>
        </div>

        <hr className={`mt-30 lg:mb-50 min-[1900px]:mt-[45px] border-[#1C1C1C4D] transition-colors duration-500 calm:transition-none ${activeIndex === 0 ? "max-lg:border-transparent" : ""}`} />

        <div className="grid items-center gap-50 lg:grid-cols-[minmax(0,802fr)_minmax(0,680fr)] lg:gap-x-120">
          <div role="tablist" aria-label={`${data.titleOne} ${data.titleTwo}`} aria-orientation="vertical" className="[overflow-anchor:none]">
            {data.items.map((item, i) => {
              const active = activeIndex === i;
              return (
                <Reveal key={item.title} index={i} className={`max-lg:border-b transition-colors duration-500 calm:transition-none ${active || activeIndex === i + 1 ? "max-lg:border-transparent" : "max-lg:border-[#1C1C1C4D]"}`}>
                  <button
                    type="button"
                    role="tab"
                    id={`why-choose-tab-${i}`}
                    aria-selected={active}
                    aria-controls={`why-choose-panel why-choose-panel-${i}`}
                    onPointerEnter={(event) => hover(event, i)}
                    onFocus={() => setActiveIndex(i)}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={(event) => select(event.currentTarget, i)}
                    className={`relative isolate flex w-full scroll-mt-(--header-h) cursor-pointer items-center gap-x-30 md:gap-x-100 py-30 lg:border-b text-left transition-colors duration-500 calm:transition-none 3xl:py-40 ${active ? "text-text-color" : "text-text-color/70"} ${active || activeIndex === i + 1 ? "border-transparent" : "border-[#1C1C1C4D]"}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 right-0 left-[calc(-1*(100vw-100cqw)/2)] -z-1 rounded-r-[20px] bg-cream-background transition-opacity duration-500 calm:transition-none ${active ? "opacity-100" : "opacity-0"}`}
                    />
                    <Image src={item.icon} alt="" width={83} height={83} className="size-[48px] shrink-0 md:size-[60px] 3xl:size-[83px]" />
                    <span className={`text-subtitle-2 max-md:leading-[1.1] ${active ? "" : "font-museo-sans-100"}`}>{item.title}</span>
                  </button>

                  <StackedPanel prefix="why-choose" index={i} active={active} image={item.image} imageAlt={item.imageAlt} photoClassName="my-20 aspect-4/3 md:aspect-3/2" />
                </Reveal>
              );
            })}
          </div>

          <div className="max-lg:hidden" id="why-choose-panel" role="tabpanel" aria-labelledby={`why-choose-tab-${activeIndex}`}>
            <ClipReveal to="left" className="relative aspect-[680/645] w-full overflow-hidden rounded-[10px]">
              <WipeImages scrollZoom images={photos} active={activeIndex} sizes="(min-width: 1900px) 680px, 36vw" className="size-full" />
            </ClipReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
