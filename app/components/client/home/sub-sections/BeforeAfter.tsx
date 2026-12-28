"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import { animate, useInView, type AnimationPlaybackControls } from "motion/react";
import { useReduceMotion } from "@/app/components/common/motionMode";

type Props = {
  before: { image: string; alt: string };
  after: { image: string; alt: string };
  // initial divider position (%)
  initial?: number;
  className?: string;
};

const clamp = (value: number) => Math.min(100, Math.max(0, value));

// intro: starts here, then springs onto `initial`
const INTRO_FROM = 88;

const BeforeAfter = ({ before, after, initial = 37.8, className = "" }: Props) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const reduce = useReduceMotion();
  const [position, setPosition] = useState(INTRO_FROM);
  const [dragging, setDragging] = useState(false);
  const inView = useInView(frameRef, { once: true, amount: 0.5 });
  const intro = useRef<AnimationPlaybackControls>(null);

  useEffect(() => {
    if (!inView) return;
    // one overshoot, then settles exactly on `initial`, no further swings
    intro.current = animate(INTRO_FROM, reduce ? [initial] : [INTRO_FROM, 24, initial], reduce
      ? { duration: 0, onUpdate: setPosition }
      : { duration: 1.4, times: [0, 0.55, 1], ease: [[0.6, 0, 0.35, 1], [0.25, 0.8, 0.3, 1]], onUpdate: setPosition });
    return () => intro.current?.stop();
  }, [inView, reduce, initial]);

  // user takes over mid-intro
  const stopIntro = () => intro.current?.stop();

  const moveTo = (clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPosition(clamp(((clientX - rect.left) / rect.width) * 100));
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    stopIntro();
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    moveTo(e.clientX);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging) moveTo(e.clientX);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft") setPosition((p) => clamp(p - step));
    else if (e.key === "ArrowRight") setPosition((p) => clamp(p + step));
    else if (e.key === "Home") setPosition(0);
    else if (e.key === "End") setPosition(100);
    else return;
    stopIntro();
    e.preventDefault();
  };

  return (
    <div
      ref={frameRef}
      className={`relative aspect-1600/595 w-full min-h-[220px] sm:min-h-[280px] md:min-h-[320px] select-none overflow-hidden rounded-[10px] ${className}`}
    >
      <Image src={after.image} alt={after.alt} fill sizes="100vw" className="object-cover" draggable={false} />

      {/* before, clipped at divider */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <Image src={before.image} alt={before.alt} fill sizes="100vw" className="object-cover" draggable={false} />
      </div>

      {/* divider with wide hit area */}
      <div className="pointer-events-none absolute inset-0 z-10" style={{ transform: `translateX(${position}%)` }}>
        <div
          role="slider"
          tabIndex={0}
          aria-label="Compare before and after"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          onKeyDown={onKeyDown}
          className={`group pointer-events-auto absolute inset-y-0 left-0 flex w-10 -translate-x-1/2 touch-none justify-center outline-none ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
        >
          <span aria-hidden="true" className="h-full w-[3px] bg-white" />
          {/* handle */}
          <span
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 flex h-[46px] w-[18px] md:h-[63px] md:w-[23px] -translate-1/2 items-center justify-center rounded-[61px] bg-white text-text-color shadow-sm group-focus-visible:ring-2 group-focus-visible:ring-secondary"
          >
            <Image src="/assets/icons/left-arrow-tip.svg" alt="" width={8} height={13} draggable={false} className="h-[10px] w-auto shrink-0 pointer-events-none md:h-[13px]" />
          </span>
        </div>
      </div>
    </div>
  );
};

export default BeforeAfter;
