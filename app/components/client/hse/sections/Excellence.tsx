"use client";

import { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import NavButton from "@/app/components/common/NavButton";
import type { ExcellenceData } from "../types";

const Excellence = ({ data }: { data: ExcellenceData }) => {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = (s: SwiperType) => setEdges({ start: s.isBeginning, end: s.isEnd });

  return (
    <section className="overflow-x-clip bg-cream-background py-140">
      <div className="container">
        <div className="flex flex-col gap-30 md:flex-row md:items-center md:justify-between">
          <SectionTitle lightFirst titleOne={data.titleOne} titleTwo={data.titleTwo} className="md:flex-row md:flex-wrap md:items-baseline md:gap-x-2" />
          <Reveal index={1} className="flex shrink-0 gap-2 sm:gap-2.5">
            <NavButton direction="prev" onClick={() => swiper?.slidePrev()} disabled={edges.start} />
            <NavButton direction="next" onClick={() => swiper?.slideNext()} disabled={edges.end} />
          </Reveal>
        </div>

        <Reveal index={2} className="mt-30 lg:mt-70">
          <Swiper
            onSwiper={(s) => {
              setSwiper(s);
              updateEdges(s);
            }}
            onProgress={updateEdges}
            onResize={updateEdges}
            onLock={updateEdges}
            onUnlock={updateEdges}
            grabCursor
            speed={800}
            slidesPerView={1.15}
            spaceBetween={10}
            breakpoints={{
              768: { slidesPerView: 1.6, spaceBetween: 20 },
              1024: { slidesPerView: 2.1, spaceBetween: 60 },
              1440: { slidesPerView: 2.35, spaceBetween: 70 },
            }}
            className="overflow-visible!"
          >
            {data.items.map((item) => (
              <SwiperSlide key={item.title} className="h-auto!">
                <article className="h-full text-text-color">
                  <div className="flex items-center gap-20">
                    <span className="flex h-[64px] w-[70px] shrink-0 items-center justify-center rounded-[10px] bg-primary 3xl:h-[84px] 3xl:w-[91px]">
                      <Image src={item.icon} alt="" aria-hidden="true" width={42} height={42} className="size-[32px] 3xl:size-[42px]" />
                    </span>
                    <h3 className="font-museo-sans-300 text-30 leading-[1.3] tracking-[0.36px] text-text-color">{item.title}</h3>
                  </div>
                  <hr className="my-30 border-[#1C1C1C99]" />
                  <p className="text-description text-text-color/60">{item.description}</p>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
      </div>
    </section>
  );
};

export default Excellence;
