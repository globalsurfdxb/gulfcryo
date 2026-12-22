"use client";

import { Fragment, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { useReduceMotion } from "@/app/components/common/motionMode";
import { REVEAL_MARGIN, revealTransition } from "@/app/components/common/cardReveal";
import { TEAM_HIDDEN, TEAM_SHOWN } from "./reveal";
import TeamCard from "./TeamCard";
import type { TeamMember } from "./types";

const PER_ROW = 4;

type RowProps = {
  members: TeamMember[];
  start: number;
  activeIndex: number;
  onActivate: (index: number) => void;
};

const Row = ({ members, start, activeIndex, onActivate }: RowProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const revealed = useInView(ref, { once: true, margin: REVEAL_MARGIN });
  const reduceMotion = useReduceMotion();

  return (
    <div ref={ref} className="grid gap-x-[9px] gap-y-30 sm:grid-cols-2 lg:grid-cols-4">
      {members.map((member, j) => {
        const i = start + j;
        return (
          <motion.div
            key={`${member.name}-${i}`}
            className="origin-bottom pt-[11.98%]"
            initial={reduceMotion ? false : TEAM_HIDDEN}
            animate={revealed ? TEAM_SHOWN : undefined}
            transition={revealTransition(j)}
          >
            <TeamCard {...member} active={activeIndex === i} onActivate={() => onActivate(i)} />
          </motion.div>
        );
      })}
    </div>
  );
};

const TeamGrid = ({ members }: { members: TeamMember[] }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const rows = Array.from({ length: Math.ceil(members.length / PER_ROW) }, (_, r) => members.slice(r * PER_ROW, (r + 1) * PER_ROW));

  return (
    <div className="mt-40">
      {rows.map((row, r) => (
        <Fragment key={r}>
          {r > 0 && <hr className="my-70 border-[#1C1C1C1A]" />}
          <Row members={row} start={r * PER_ROW} activeIndex={activeIndex} onActivate={setActiveIndex} />
        </Fragment>
      ))}
    </div>
  );
};

export default TeamGrid;
