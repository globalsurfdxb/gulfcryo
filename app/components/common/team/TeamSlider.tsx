"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { REVEAL_MARGIN, revealTransition } from "@/app/components/common/cardReveal";
import { TEAM_HIDDEN, TEAM_SHOWN } from "./reveal";
import TeamCard from "./TeamCard";
import type { TeamMember } from "./types";

const TeamSlider = ({ members, className = "" }: { members: TeamMember[]; className?: string }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const ref = useRef<HTMLDivElement>(null);
  const revealed = useInView(ref, { once: true, margin: REVEAL_MARGIN });

  return (
    <div ref={ref} className={`mt-40 ${className}`}>
      <Swiper
        grabCursor
        speed={800}
        slidesPerView={1.2}
        spaceBetween={9}
        breakpoints={{
          490: { slidesPerView: 1.8 },
          768: { slidesPerView: 2.5 },
          1024: { slidesPerView: 3.3 },
          1280: { slidesPerView: 4 },
        }}
        className="overflow-x-clip! overflow-y-visible! max-lg:overflow-visible!"
      >
        {members.map((member, i) => (
          <SwiperSlide key={`${member.name}-${i}`}>
            <motion.div
              className="origin-bottom pt-[11.98%]"
              initial={TEAM_HIDDEN}
              animate={revealed ? TEAM_SHOWN : undefined}
              transition={revealTransition(i)}
            >
              <TeamCard
                {...member}
                active={activeIndex === i}
                onActivate={() => setActiveIndex(i)}
              />
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default TeamSlider;
