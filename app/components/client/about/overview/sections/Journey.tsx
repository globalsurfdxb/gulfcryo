"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { journeyData } from "../data";
import SectionTitle from "@/app/components/common/SectionTitle";
import NavButton from "@/app/components/common/NavButton";
import Reveal from "@/app/components/common/Reveal";
import { CARD_HIDDEN, CARD_SHOWN, REVEAL_MARGIN, revealTransition } from "@/app/components/common/cardReveal";
import JourneyCard from "../sub-sections/JourneyCard";

type Props = {
  data: typeof journeyData;
};

const Journey = ({ data }: Props) => {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [activeIndex, setActiveIndex] = useState(0);

  const updateEdges = (s: SwiperType) => setEdges({ start: s.isBeginning, end: s.isEnd });

  // last card stops at the container's right edge (the header row is container-wide)
  const rowRef = useRef<HTMLDivElement>(null);
  const fitEnd = (s: SwiperType) => {
    const row = rowRef.current;
    if (!row) return;
    const after = Math.max(0, Math.round(s.width - row.clientWidth));
    if (s.params.slidesOffsetAfter === after) return;
    s.params.slidesOffsetAfter = after;
    s.update();
  };

  const sliderRef = useRef<HTMLDivElement>(null);
  const revealed = useInView(sliderRef, { once: true, margin: REVEAL_MARGIN });

  return (
    <section id="history" className="overflow-x-clip py-140">
      <div className="container">
        <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} />
        <div ref={rowRef} className="mt-30 flex flex-col gap-30 md:flex-row xl:mt-0 md:items-end md:justify-between">
          <Reveal index={1}>
            <p className="text-description text-[#575757]">{data.quote}</p>
          </Reveal>
          <Reveal index={2} className="shrink-0">
            <div className="flex gap-2 sm:gap-2.5">
              <NavButton direction="prev" onClick={() => swiper?.slidePrev()} disabled={edges.start} />
              <NavButton direction="next" onClick={() => swiper?.slideNext()} disabled={edges.end} />
            </div>
          </Reveal>
        </div>

        <div ref={sliderRef} className="mt-30 lg:mt-70 mr-[calc(50%-50vw)]">
          <Swiper
            onSwiper={(s) => {
              setSwiper(s);
              fitEnd(s);
              updateEdges(s);
            }}
            // on every move, so the arrows match the real position
            onProgress={updateEdges}
            onResize={(s) => {
              fitEnd(s);
              updateEdges(s);
            }}
            onSlideChange={(s) => setActiveIndex(s.activeIndex)}
            grabCursor
            speed={800}
            slidesPerView="auto"
            spaceBetween={10}
            breakpoints={{ 1024: { spaceBetween: 30 } }}
            className="max-lg:overflow-visible!"
          >
            {data.slides.map((slide, i) => (
              <SwiperSlide key={i} className="w-[82vw]! md:w-[62vw]! lg:w-[min(50.68vw,973px)]!">
                <motion.div
                  className="origin-bottom"
                  initial={CARD_HIDDEN}
                  animate={revealed ? CARD_SHOWN : undefined}
                  transition={revealTransition(i)}
                >
                  <JourneyCard {...slide} active={activeIndex === i} onActivate={() => setActiveIndex(i)} />
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Journey;
