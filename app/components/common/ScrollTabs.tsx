"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import ArrowIcon from "./ArrowIcon";
import { useReduceMotion } from "./motionMode";

const SLACK = 12;

type Props = {
  label: string;
  className?: string;
  children: ReactNode;
};

const pickedIndex = (row: HTMLElement) => Array.from(row.children).findIndex((tab) => tab.querySelector("input:checked"));

const ScrollTabs = ({ label, className = "", children }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const [can, setCan] = useState({ prev: false, next: false });
  const reduceMotion = useReduceMotion();

  const measure = useCallback(() => {
    const row = ref.current;
    if (!row) return;
    const overflows = row.scrollWidth - row.clientWidth > SLACK;
    const index = pickedIndex(row);
    const prev = overflows && index > 0;
    const next = overflows && index < row.children.length - 1;
    setCan((old) => (old.prev === prev && old.next === next ? old : { prev, next }));
  }, []);

  useEffect(() => {
    const row = ref.current;
    if (!row) return;
    const observer = new ResizeObserver(measure);
    [row, ...row.children].forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [measure]);

  const step = (direction: "prev" | "next") => {
    const row = ref.current;
    if (!row) return;
    row.children[pickedIndex(row) + (direction === "next" ? 1 : -1)]?.querySelector("input")?.click();
  };

  const showPicked = () => {
    const row = ref.current;
    const tab = row?.children[pickedIndex(row)] as HTMLElement | undefined;
    if (!row || !tab) return;
    measure();
    row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <div className="relative">
      <div ref={ref} onChange={showPicked} className={`relative flex overflow-x-auto scrollbar-hide ${className}`}>
        {children}
      </div>
      {(["prev", "next"] as const).map((direction) => (
        <div
          key={direction}
          className={`pointer-events-none absolute top-0 bottom-0.5 flex items-center from-secondary from-75% to-secondary/0 transition-[opacity,visibility] duration-300 calm:transition-none lg:hidden ${direction === "prev" ? "left-0 bg-linear-to-r pr-2.5 pl-1.5" : "right-0 bg-linear-to-l pr-1.5 pl-2.5"} ${can[direction] ? "visible opacity-100" : "invisible opacity-0"}`}
        >
          <button
            type="button"
            aria-label={`${direction === "prev" ? "Previous" : "Next"} ${label}`}
            onClick={() => step(direction)}
            className="pointer-events-auto grid size-7 cursor-pointer place-items-center rounded-full bg-white text-primary transition-[scale] duration-300 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white calm:transition-none"
          >
            <ArrowIcon className={`size-3.5 ${direction === "prev" ? "rotate-180" : ""}`} />
          </button>
        </div>
      ))}
    </div>
  );
};

export default ScrollTabs;
