"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";

type Props = {
  before: { image: string; alt: string };
  after: { image: string; alt: string };
  // where the divider starts, in % from the left
  initial?: number;
  className?: string;
};

const clamp = (value: number) => Math.min(100, Math.max(0, value));

// "after" fills the frame; "before" sits on top, clipped to the left of the divider.
// Drag the divider (or focus it and use the arrow keys) to reveal more of either image.
const BeforeAfter = ({ before, after, initial = 37.8, className = "" }: Props) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(initial);
  const [dragging, setDragging] = useState(false);

  const moveTo = (clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPosition(clamp(((clientX - rect.left) / rect.width) * 100));
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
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
    e.preventDefault();
  };

  return (
    <div
      ref={frameRef}
      className={`relative aspect-1600/595 select-none overflow-hidden rounded-[10px] ${className}`}
    >
      <Image src={after.image} alt={after.alt} fill sizes="100vw" className="object-cover" draggable={false} />

      {/* before: same size as the frame, clipped at the divider so the two images line up */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <Image src={before.image} alt={before.alt} fill sizes="100vw" className="object-cover" draggable={false} />
      </div>

      {/* divider: a wide invisible hit area around the 3px line, so it is easy to grab */}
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
        style={{ left: `${position}%` }}
        className={`group absolute inset-y-0 z-10 flex w-10 -translate-x-1/2 touch-none justify-center outline-none ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
      >
        <span aria-hidden="true" className="h-full w-[3px] bg-white" />
        {/* pill handle: 23×63, radius 61 */}
        <span
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 flex h-[63px] w-[23px] -translate-1/2 items-center justify-center rounded-[61px] bg-white text-text-color shadow-sm group-focus-visible:ring-2 group-focus-visible:ring-secondary"
        >
          <Image src="/assets/icons/left-arrow-tip.svg" alt="" width={8} height={13} draggable={false} className="shrink-0 pointer-events-none" />
        </span>
      </div>
    </div>
  );
};

export default BeforeAfter;
