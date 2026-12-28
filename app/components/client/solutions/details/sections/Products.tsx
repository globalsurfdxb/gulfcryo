"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import SectionHeader from "@/app/components/common/SectionHeader";
import { CARD_HIDDEN, CARD_SHOWN, REVEAL_MARGIN, revealTransition } from "@/app/components/common/cardReveal";
import ProductCard from "./ProductCard";
import type { SolutionProducts } from "../types";

const Products = ({ data }: { data: SolutionProducts }) => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const revealed = useInView(sliderRef, { once: true, margin: REVEAL_MARGIN });

  return (
    <section className="overflow-x-clip py-140">
      <div className="container">
        <SectionHeader titleOne={data.titleOne} titleTwo={data.titleTwo} description={data.description} lightFirst={false} lineColor="border-[#1C1C1C4D]" />

        <div ref={sliderRef} className="mt-30 lg:mt-50">
          <Swiper
            grabCursor
            speed={800}
            slidesPerView={1.15}
            spaceBetween={2}
            breakpoints={{
              490: { slidesPerView: 1.5 },
              768: { slidesPerView: 2.2 },
              1024: { slidesPerView: 3.2 },
              1280: { slidesPerView: 4 },
            }}
            className="isolate max-lg:overflow-visible!"
          >
            {data.items.map((item, i) => (
              <SwiperSlide key={item.title}>
                <motion.div
                  className="origin-bottom"
                  initial={CARD_HIDDEN}
                  animate={revealed ? CARD_SHOWN : undefined}
                  transition={revealTransition(i)}
                >
                  <ProductCard {...item} />
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Products;
