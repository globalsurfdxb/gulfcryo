"use client";

import Image from "next/image";
import { whyUsData } from "../data";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import WipeImages from "@/app/components/common/WipeImages";
import StackedPanel from "@/app/components/common/StackedPanel";
import useStackedTabs from "@/app/components/common/useStackedTabs";

type Props = {
  data: typeof whyUsData;
};

const ICON = "col-start-1 row-start-1 -m-[calc(var(--h)*0.06)] h-[calc(var(--h)*1.12)] w-auto max-w-none transition-opacity duration-500 calm:transition-none";

const WhyUs = ({ data }: Props) => {
  const { activeIndex, setActiveIndex, hover, select } = useStackedTabs("why-us");

  return (
    <section className="py-140">
      <div className="container">
        <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} />

        <div className="mt-30 grid lg:mt-80 lg:grid-cols-[minmax(0,409px)_1fr] lg:gap-x-130">
          <Reveal className="max-lg:hidden lg:self-center">
            <div id="why-us-panel" role="tabpanel" aria-labelledby={`why-us-tab-${activeIndex}`}>
              <WipeImages
                images={data.items.map((item) => ({ src: item.image, alt: item.imageAlt }))}
                active={activeIndex}
                sizes="409px"
                className="aspect-409/468 w-full max-w-[409px] rounded-[10px]"
              />
              <div className="mt-30 grid max-w-[409px]">
                {data.items.map((item, i) => (
                  <p
                    key={item.title}
                    aria-hidden={activeIndex !== i}
                    className={`col-start-1 row-start-1 text-description-3 text-text-color/70 transition-opacity duration-500 ${activeIndex === i ? "opacity-100 delay-150" : "opacity-0"}`}
                  >
                    {item.text}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>

          <div role="tablist" aria-label={data.titleOne} aria-orientation="vertical" className="[overflow-anchor:none]">
            {data.items.map((item, i) => {
              const active = activeIndex === i;
              return (
                <Reveal key={item.title} index={i} className="max-lg:border-b max-lg:border-[#1C1C1C4D] max-lg:first:border-t">
                  <button
                    type="button"
                    role="tab"
                    id={`why-us-tab-${i}`}
                    aria-selected={active}
                    aria-controls={`why-us-panel why-us-panel-${i}`}
                    onPointerEnter={(event) => hover(event, i)}
                    onFocus={() => setActiveIndex(i)}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={(event) => select(event.currentTarget, i)}
                    className={`flex w-full scroll-mt-(--header-h) cursor-pointer items-center justify-between gap-30 border-[#1C1C1C4D] lg:cursor-default lg:border-b ${i === 0 ? "pb-30 max-lg:pt-30 3xl:pb-[35px]" : "py-30 3xl:py-[35px]"} text-left transition-colors duration-500 ${active ? "text-text-color" : "text-text-color/60"}`}
                  >
                    <span className="text-50 text-trim -tracking-[0.01em] font-museo-sans-100">{item.title}</span>
                    <span aria-hidden="true" className="grid shrink-0 [--h:40px] md:[--h:44px] 3xl:[--h:50px]">
                      <Image src={item.icon} alt="" width={56} height={56} className={`${ICON} ${active ? "opacity-0" : "opacity-100"}`} />
                      <Image src={item.iconActive} alt="" width={56} height={56} className={`${ICON} ${active ? "opacity-100" : "opacity-0"}`} />
                    </span>
                  </button>

                  <StackedPanel prefix="why-us" index={i} active={active} image={item.image} imageAlt={item.imageAlt} photoClassName="aspect-4/3 md:aspect-video">
                    <p className="mt-20 pb-30 text-description-3 text-text-color/70">{item.text}</p>
                  </StackedPanel>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
