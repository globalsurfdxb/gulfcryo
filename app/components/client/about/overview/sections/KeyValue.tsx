"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { keyValueData } from "../data";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import { CARD_HIDDEN, CARD_SHOWN, REVEAL_MARGIN, revealTransition } from "@/app/components/common/cardReveal";
import ClipReveal from "@/app/components/common/ClipReveal";
import KeyValueCard from "../sub-sections/KeyValueCard";
import ScrollZoomImage from "@/app/components/common/ScrollZoomImage";

type Props = {
  data: typeof keyValueData;
};

const KeyValue = ({ data }: Props) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const sliderRef = useRef<HTMLDivElement>(null);
  const revealed = useInView(sliderRef, { once: true, margin: REVEAL_MARGIN });

  return (
    <section className="overflow-x-clip py-140">
      <div className="container">
        <div className="grid gap-50 lg:grid-cols-[minmax(0,0.9fr)_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-100 lg:gap-y-0 min-[1900px]:gap-x-[104px]">
          <div className="lg:col-start-2 lg:pt-60">
            <Reveal>
              <p className="border-b border-border-color pb-30 font-museo-sans-500 text-15 leading-[1.26666667] uppercase text-text-color">
                {data.label}
              </p>
            </Reveal>
            <SectionTitle lightFirst titleOne={data.titleOne} titleTwo={data.titleTwo} className="mt-40 lg:mt-70" />
            <Reveal index={1}>
              <p className="mt-30 lg:mt-50 text-description text-text-color/60">{data.description}</p>
            </Reveal>
          </div>

          <div className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <ClipReveal className="relative aspect-5/4 lg:aspect-707/878 w-full max-h-[500px] lg:max-h-none lg:min-h-full lg:max-w-[707px] overflow-hidden rounded-[10px]">
              <ScrollZoomImage src={data.image} alt={data.imageAlt} sizes="(min-width: 1024px) 45vw, 100vw" className="max-lg:[&_img]:object-bottom max-lg:[&>div]:origin-bottom" />
            </ClipReveal>
          </div>

          <Reveal index={2} className="lg:col-start-2 lg:self-end lg:pt-100">
            <p className="hero-title max-w-[8ch] uppercase leading-[1.05] text-primary">{data.highlight.value}</p>
            <p className="mt-20 max-w-[27ch] text-subtitle text-text-color/60">{data.highlight.text}</p>
          </Reveal>
        </div>

        <div ref={sliderRef} className="mt-30 lg:mt-70">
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
            className="max-lg:overflow-visible!"
          >
            {data.cards.map((card, i) => (
              <SwiperSlide key={card.title} className="max-lg:h-auto!">
                <motion.div
                  className="origin-bottom max-lg:h-full"
                  initial={CARD_HIDDEN}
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
