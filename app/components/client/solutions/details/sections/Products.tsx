"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import SectionHeader from "@/app/components/common/SectionHeader";
import Reveal from "@/app/components/common/Reveal";
import ProductCard from "./ProductCard";
import type { SolutionProducts } from "../types";

const Products = ({ data }: { data: SolutionProducts }) => {
  return (
    <section className="py-140">
      <div className="container">
        <SectionHeader titleOne={data.titleOne} titleTwo={data.titleTwo} description={data.description} lightFirst={false} lineColor="border-[#1C1C1C4D]" />

        <Reveal index={1} className="mt-50">
          <Swiper
            grabCursor
            speed={800}
            slidesPerView={1.2}
            spaceBetween={2}
            breakpoints={{
              768: { slidesPerView: 2.2 },
              1024: { slidesPerView: 3.2 },
              1280: { slidesPerView: 4 },
            }}
            className="isolate"
          >
            {data.items.map((item) => (
              <SwiperSlide key={item.title}>
                <ProductCard {...item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
      </div>
    </section>
  );
};

export default Products;
