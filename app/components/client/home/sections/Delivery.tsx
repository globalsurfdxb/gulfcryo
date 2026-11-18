"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { deliveryData } from "../data";
import PartnerCard from "../sub-sections/PartnerCard";
import SectionTitle from "@/app/components/common/SectionTitle";
import NavButton from "@/app/components/common/NavButton";

type Props = {
  data: typeof deliveryData;
};

const Delivery = ({ data }: Props) => {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  // centre card active by default
  const [activeIndex, setActiveIndex] = useState(1);

  const updateEdges = (s: SwiperType) => setEdges({ start: s.isBeginning, end: s.isEnd });

  return (
    <section className="py-140">
      <div className="container overflow-hidden">
        <div className="flex flex-col max-md:gap-30 md:flex-row md:items-end justify-between gap-20">
          <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} />
          <div className="flex shrink-0 gap-2 sm:gap-2.5">
            <NavButton direction="prev" onClick={() => swiper?.slidePrev()} disabled={edges.start} />
            <NavButton direction="next" onClick={() => swiper?.slideNext()} disabled={edges.end} />
          </div>
        </div>

        <Swiper
          onSwiper={(s) => {
            setSwiper(s);
            updateEdges(s);
          }}
          onSlideChange={updateEdges}
          onResize={updateEdges}
          grabCursor
          speed={800}
          slidesPerView={1.15}
          spaceBetween={10}
          breakpoints={{
            768: { slidesPerView: 2 },
            1280: { slidesPerView: 3 },
          }}
          className="mt-50 max-md:!overflow-visible"
        >
          {data.partners.map((partner, i) => (
            <SwiperSlide key={`${partner.name}-${i}`} className="flex! h-auto! flex-col">
              <PartnerCard {...partner} active={activeIndex === i} onActivate={() => setActiveIndex(i)} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Delivery;
