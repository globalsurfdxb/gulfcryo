"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { useReduceMotion } from "@/app/components/common/motionMode";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { deliveryData } from "../data";
import PartnerCard from "../sub-sections/PartnerCard";
import SectionTitle from "@/app/components/common/SectionTitle";
import NavButton from "@/app/components/common/NavButton";
import Reveal from "@/app/components/common/Reveal";
import { CARD_HIDDEN, CARD_SHOWN, REVEAL_MARGIN, revealTransition } from "@/app/components/common/cardReveal";

type Props = {
  data: typeof deliveryData;
};

const Delivery = ({ data }: Props) => {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  // centre card active by default
  const [activeIndex, setActiveIndex] = useState(1);

  const updateEdges = (s: SwiperType) => setEdges({ start: s.isBeginning, end: s.isEnd });

  // reveal once the slider is well into view
  const sliderRef = useRef<HTMLDivElement>(null);
  const revealed = useInView(sliderRef, { once: true, margin: REVEAL_MARGIN });
  const reduceMotion = useReduceMotion();

  return (
    <section className="overflow-x-clip py-140">
      <div className="container md:overflow-hidden">
        <div className="flex flex-col max-md:gap-30 md:flex-row md:items-end justify-between gap-20">
          <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} />
          <Reveal index={1} className="shrink-0">
            <div className="flex shrink-0 gap-2 sm:gap-2.5">
              <NavButton direction="prev" onClick={() => swiper?.slidePrev()} disabled={edges.start} />
              <NavButton direction="next" onClick={() => swiper?.slideNext()} disabled={edges.end} />
            </div>
          </Reveal>
        </div>

        <div ref={sliderRef}>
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
              490: { slidesPerView: 1.5 },
              768: { slidesPerView: 2 },
              1280: { slidesPerView: 3 },
            }}
            className="mt-50 max-md:!overflow-visible"
          >
            {data.partners.map((partner, i) => (
              <SwiperSlide key={`${partner.name}-${i}`} className="flex! h-auto! flex-col">
                <motion.div
                  className="flex flex-1 flex-col origin-bottom"
                  initial={reduceMotion ? false : CARD_HIDDEN}
                  animate={revealed ? CARD_SHOWN : undefined}
                  transition={revealTransition(i)}
                >
                  <PartnerCard {...partner} active={activeIndex === i} onActivate={() => setActiveIndex(i)} />
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Delivery;
