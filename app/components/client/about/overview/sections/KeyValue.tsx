"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useReduceMotion } from "@/app/components/common/motionMode";
import { keyValueData } from "../data";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import { CARD_HIDDEN, CARD_SHOWN, REVEAL_MARGIN, revealTransition } from "@/app/components/common/cardReveal";
import KeyValueCard from "../sub-sections/KeyValueCard";
import ScrollZoomImage from "@/app/components/common/ScrollZoomImage";

type Props = {
  data: typeof keyValueData;
};

const KeyValue = ({ data }: Props) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const sliderRef = useRef<HTMLDivElement>(null);
  const revealed = useInView(sliderRef, { once: true, margin: REVEAL_MARGIN });
  const reduceMotion = useReduceMotion();

  return (
    <section className="overflow-x-clip py-140">
      <div className="container">
        <div className="grid gap-60 lg:grid-cols-[minmax(0,0.9fr)_1fr] lg:gap-x-100 min-[1900px]:gap-[104px]">
          <Reveal>
            <div className="relative aspect-707/878 w-full max-w-[707px] overflow-hidden rounded-[10px]">
              <ScrollZoomImage src={data.image} alt={data.imageAlt} sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
          </Reveal>

          <div className="flex flex-col lg:pt-60">
            <Reveal>
              <p className="border-b border-border-color pb-30 font-museo-sans-500 text-15 leading-[1.26666667] uppercase text-text-color">
                {data.label}
              </p>
            </Reveal>
            <SectionTitle lightFirst titleOne={data.titleOne} titleTwo={data.titleTwo} className="mt-70" />
            <Reveal index={1}>
              <p className="mt-50 text-description text-text-color/60">{data.description}</p>
            </Reveal>
            <Reveal index={2} className="mt-60 lg:mt-auto lg:pt-100">
              <p className="hero-title max-w-[8ch] uppercase leading-[1.05] text-primary">{data.highlight.value}</p>
              <p className="mt-20 max-w-[27ch] text-subtitle text-text-color/60">{data.highlight.text}</p>
            </Reveal>
          </div>
        </div>

        <div ref={sliderRef} className="mt-70">
          <Swiper
            grabCursor
            speed={800}
            slidesPerView={1.15}
            spaceBetween={11}
            breakpoints={{
              490: { slidesPerView: 1.6 },
              768: { slidesPerView: 2.4 },
              1024: { slidesPerView: 3.2 },
              1280: { slidesPerView: 4 },
            }}
            className="max-md:overflow-visible!"
          >
            {data.cards.map((card, i) => (
              <SwiperSlide key={card.title}>
                <motion.div
                  className="origin-bottom"
                  initial={reduceMotion ? false : CARD_HIDDEN}
                  animate={revealed ? CARD_SHOWN : undefined}
                  transition={revealTransition(i)}
                >
                  <KeyValueCard {...card} active={activeIndex === i} play={revealed} onActivate={() => setActiveIndex(i)} />
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default KeyValue;
