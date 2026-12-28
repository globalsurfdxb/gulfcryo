"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { CARD_HIDDEN, CARD_SHOWN, REVEAL_MARGIN, revealTransition } from "@/app/components/common/cardReveal";
import SplitHeader from "../sub-sections/SplitHeader";
import type { QualityData } from "../types";

const Quality = ({ data }: { data: QualityData }) => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const revealed = useInView(sliderRef, { once: true, margin: REVEAL_MARGIN });

  return (
    <section className="overflow-x-clip py-140">
      <div className="container">
        <SplitHeader titleOne={data.titleOne} titleTwo={data.titleTwo} description={data.description} />

        <div ref={sliderRef}>
          <Swiper
            grabCursor
            speed={800}
            slidesPerView={1.15}
            spaceBetween={2}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
            className="max-md:overflow-visible!"
          >
            {data.items.map((item, i) => (
              <SwiperSlide key={item.title} className="h-auto!">
                <motion.div
                  className="grid h-full grid-cols-[minmax(0,1fr)] origin-bottom"
                  initial={CARD_HIDDEN}
                  animate={revealed ? CARD_SHOWN : undefined}
                  transition={revealTransition(i)}
                >
                  <article className="group relative isolate flex aspect-[399/359] flex-col self-stretch justify-self-stretch overflow-clip rounded-[20px] p-30 text-white">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 87vw"
                      className="-z-2 object-cover transition-transform duration-700 ease-out group-hover:scale-105 calm:transition-none"
                    />
                    <div aria-hidden="true" className="absolute inset-0 -z-1 bg-[#1C1C1CD9] transition-colors duration-500 group-hover:bg-[#679F16E5] calm:transition-none" />

                    <Image src={item.icon} alt="" aria-hidden="true" width={54} height={54} className="size-[44px] self-end 3xl:size-[54px]" />
                    <hr className="mt-[25px] border-[#FFFFFF4D]" />

                    <div className="mt-auto pt-30">
                      <h3 className="text-subtitle">{item.title}</h3>
                      <p className="mt-20 text-description">{item.description}</p>
                    </div>
                  </article>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Quality;
