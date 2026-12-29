"use client";

import { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import Reveal from "@/app/components/common/Reveal";
import NavButton from "@/app/components/common/NavButton";
import SplitHeader from "../sub-sections/SplitHeader";
import type { CertificationsData } from "../types";

const Certifications = ({ data }: { data: CertificationsData }) => {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = (s: SwiperType) => setEdges({ start: s.isBeginning, end: s.isEnd });

  const buttons = (
    <div className="flex gap-2 sm:gap-2.5">
      <NavButton direction="prev" onClick={() => swiper?.slidePrev()} disabled={edges.start} />
      <NavButton direction="next" onClick={() => swiper?.slideNext()} disabled={edges.end} />
    </div>
  );

  return (
    <section id="certifications" className="overflow-x-clip bg-cream-background py-140">
      <div className="container">
        <SplitHeader titleOne={data.title} description={data.description} align="center" lineColor="border-[#1C1C1C33]" actions={buttons} />

        <Reveal index={2}>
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
            slidesPerView="auto"
            className="max-lg:overflow-visible!"
          >
            {data.items.map((item, i) => (
              <SwiperSlide key={`${item.title}-${i}`} className={`h-auto! w-auto! ${i > 0 ? "border-l border-[#1C1C1C33]" : ""}`}>
                <article className={`flex h-full flex-col items-center py-20 text-center text-text-color ${i === 0 ? "pr-100" : i === data.items.length - 1 ? "pl-100" : "px-100"}`}>
                  <Image src={item.logo} alt={item.logoAlt} width={203} height={189} className="h-auto w-[150px] md:w-[170px] 3xl:w-[203px]" />
                  <h3 className="mt-30 text-description-3 text-text-color">{item.title}</h3>
                  <p className="mt-[5px] text-description text-text-color">{item.description}</p>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>

        <Reveal index={3} className="mt-50 flex justify-end max-lg:hidden">
          {buttons}
        </Reveal>
      </div>
    </section>
  );
};

export default Certifications;
