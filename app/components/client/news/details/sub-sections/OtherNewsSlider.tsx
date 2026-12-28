"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Reveal from "@/app/components/common/Reveal";
import type { NewsItem } from "@/app/components/common/news/types";
import OtherNewsCard from "./OtherNewsCard";

const OtherNewsSlider = ({ items, className = "" }: { items: NewsItem[]; className?: string }) => {
  return (
    <div className={className}>
      <Swiper grabCursor speed={800} slidesPerView={1.2} spaceBetween={10} breakpoints={{ 640: { slidesPerView: 2.2 } }} className="overflow-visible!">
        {items.map((item, i) => (
          <SwiperSlide key={item.slug} className="h-auto!">
            <Reveal index={i + 1} className="h-full">
              <OtherNewsCard item={item} />
            </Reveal>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default OtherNewsSlider;
