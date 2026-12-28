"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import SectionTitle from "@/app/components/common/SectionTitle";
import NavButton from "@/app/components/common/NavButton";
import Reveal from "@/app/components/common/Reveal";
import type { ComplianceData } from "../types";

const Compliance = ({ data }: { data: ComplianceData }) => {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const rowRef = useRef<HTMLDivElement>(null);

  const updateEdges = (s: SwiperType) => setEdges({ start: s.isBeginning, end: s.isEnd });

  const fitEnd = (s: SwiperType) => {
    const row = rowRef.current;
    if (!row) return;
    const after = Math.max(0, Math.round(s.width - row.clientWidth));
    if (s.params.slidesOffsetAfter === after) return;
    s.params.slidesOffsetAfter = after;
    s.update();
  };

  return (
    <section className="overflow-x-clip bg-cream-background py-140">
      <div className="container">
        <div ref={rowRef} className="flex flex-col gap-30 md:flex-row md:items-end md:justify-between">
          <SectionTitle lightFirst titleOne={data.titleOne} titleTwo={data.titleTwo} className="md:flex-row md:flex-wrap md:items-baseline md:gap-x-2" />
          <Reveal index={1} className="shrink-0">
            <div className="flex gap-2 sm:gap-2.5">
              <NavButton direction="prev" onClick={() => swiper?.slidePrev()} disabled={edges.start} />
              <NavButton direction="next" onClick={() => swiper?.slideNext()} disabled={edges.end} />
            </div>
          </Reveal>
        </div>

        <Reveal index={2} className="mt-30 lg:mt-60 mr-[calc(50%-50vw)]">
          <Swiper
            onSwiper={(s) => {
              setSwiper(s);
              fitEnd(s);
              updateEdges(s);
            }}
            onProgress={updateEdges}
            onResize={(s) => {
              fitEnd(s);
              updateEdges(s);
            }}
            grabCursor
            speed={800}
            slidesPerView="auto"
            spaceBetween={10}
            breakpoints={{
              768: { spaceBetween: 20 },
              1024: { spaceBetween: 60 },
              1440: { spaceBetween: 70 },
            }}
            className="max-lg:overflow-visible!"
          >
            {data.items.map((item) => (
              <SwiperSlide key={item.title} className="w-[80vw]! md:w-[44vw]! lg:w-[min(30.2vw,580px)]!">
                <article>
                  <div className="flex items-center gap-20">
                    {item.icon ? (
                      <Image src={item.icon} alt="" aria-hidden="true" width={91} height={84} className="h-[64px] w-auto shrink-0 3xl:h-[84px] rounded-[10px]" />
                    ) : (
                      <span aria-hidden="true" className="h-[64px] w-[70px] shrink-0 3xl:h-[84px] 3xl:w-[91px] rounded-[10px] bg-[#1C1C1C0D]" />
                    )}
                    <h3 className="font-museo-sans-300 text-30 leading-[130%] tracking-[0.012em] text-text-color">{item.title}</h3>
                  </div>
                  <hr className="my-30 border-[#1C1C1C99]" />
                  <p className="text-description-3 text-text-color/60">{item.description}</p>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
      </div>
    </section>
  );
};

export default Compliance;
