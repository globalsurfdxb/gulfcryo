"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type TouchEvent } from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import { useReduceMotion } from "@/app/components/common/motionMode";
import { capabilityData } from "../data";
import CommonButton from "@/app/components/common/CommonButton";
import { STAGE_PINNED_EVENT } from "@/app/components/common/events";
import RegionMap, { KIND_COLOR } from "./RegionMap";
import styles from "./RegionStage.module.css";

type Network = typeof capabilityData.network;

type Props = {
  data: Network;
};

type FigureProps = {
  value: string;
  // true while the figure's chapter is the one on screen
  play: boolean;
  // shown as written, no count-up
  still?: boolean;
  className?: string;
};

// counts up the last 100; hidden final value holds the width
const COUNT_SPAN = 100;

const Figure = ({ value, play, still = false, className = "" }: FigureProps) => {
  const reduce = useReduceMotion();
  const match = still ? null : value.match(/\d[\d,]*/);
  const counts = match !== null;
  const target = match ? parseInt(match[0].replace(/,/g, ""), 10) : 0;
  const from = Math.max(0, target - COUNT_SPAN);
  const count = useMotionValue(target);
  const text = useTransform(count, (current) => {
    if (!match) return value;
    const rounded = Math.round(current);
    const number = match[0].includes(",") ? rounded.toLocaleString("en-US") : String(rounded);
    const start = match.index ?? 0;
    return value.slice(0, start) + number + value.slice(start + match[0].length);
  });

  useEffect(() => {
    if (!play || !counts || reduce) return;
    count.set(from);
    const controls = animate(count, target, { duration: 1.4, ease: [0.16, 1, 0.3, 1] });
    return () => {
      controls.stop();
      count.set(target);
    };
  }, [play, counts, reduce, count, from, target]);

  if (!counts) return <span className={className}>{value}</span>;
  return (
    <span className={`inline-grid tabular-nums ${className}`}>
      <span className="invisible col-start-1 row-start-1">{value}</span>
      <motion.span className="col-start-1 row-start-1" aria-hidden="true">
        {text}
      </motion.span>
      <span className="sr-only">{value}</span>
    </span>
  );
};

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

// stepper swipe: min horizontal travel (px), and it must be mostly sideways
const SWIPE_MIN = 40;
const SWIPE_RATIO = 1.5;

// pin query must match RegionStage.module.css

// chapters share one grid cell and cross-fade
const layerClass = (on: boolean) =>
  `col-start-1 row-start-1 min-w-0 transition-[opacity,translate] duration-[280ms,520ms] ease-[cubic-bezier(0.4,0,0.2,1),cubic-bezier(0.2,0.7,0.2,1)] calm:transition-none ${
    on
      ? "opacity-100 delay-140 starting:translate-y-3.5 starting:opacity-0"
      : "pointer-events-none translate-y-3.5 opacity-0 max-xl:hidden [@media(max-height:639.98px)]:hidden"
  }`;

// pins and scroll-steps chapters when roomy; stepper otherwise
const RegionStage = ({ data }: Props) => {
  const total = data.layers.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  // rail fill 0-1 (motion value, no re-render)
  const fill = useMotionValue(1 / total);
  // height, not scale, keeps rounded ends
  const fillHeight = useTransform(fill, (value) => `${value * 100}%`);
  const inView = useInView(pinRef, { amount: 0.3 });
  // pinned = scroll drives the chapters; otherwise the stepper does (click or swipe)
  const pinnedRef = useRef(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = pinnedRef.current || e.touches.length > 1 ? null : { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e: TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) < SWIPE_MIN || Math.abs(dx) < Math.abs(dy) * SWIPE_RATIO) return;
    // swipe left = next, right = previous; stops at the ends
    setActive((i) => Math.min(total - 1, Math.max(0, i + (dx < 0 ? 1 : -1))));
  };

  useLayoutEffect(() => {
    const track = trackRef.current;
    const pin = pinRef.current;
    if (!track || !pin) return;

    let frame = 0;
    let pinned = false;
    let pad = 0;
    // pinned state, read by the Header
    let engaged = false;
    const setEngaged = (value: boolean) => {
      if (value === engaged) return;
      engaged = value;
      window.dispatchEvent(new CustomEvent(STAGE_PINNED_EVENT, { detail: value }));
    };

    // scroll position picks the chapter
    const update = () => {
      frame = 0;
      if (!pinned) return setEngaged(false);
      const rect = track.getBoundingClientRect();
      const pinHeight = pin.offsetHeight;
      const distance = rect.height - pinHeight;
      if (distance <= 0) return setEngaged(false);
      // rest position ignores the header, so hiding it can't un-pin
      const rest = Math.max(-pad, (window.innerHeight - pinHeight) / 2);
      setEngaged(rect.top < rest - 2 && rect.bottom > rest + pinHeight + 2);
      const progress = clamp01((rest - rect.top) / distance);
      fill.set(1 / total + progress * (1 - 1 / total));
      setActive(Math.min(total - 1, Math.floor(progress * total)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // track needs the stage height
    const measure = () => {
      const style = getComputedStyle(pin);
      pinned = style.position === "sticky";
      pinnedRef.current = pinned;
      pad = parseFloat(style.paddingTop) || 0;
      track.style.setProperty("--rs-pin-h", `${pin.offsetHeight}px`);
      schedule();
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(pin);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", schedule, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      setEngaged(false);
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", schedule);
    };
  }, [fill, total]);

  return (
    <div ref={trackRef} className={styles.track} style={{ "--rs-steps": total } as CSSProperties}>
      <div
        ref={pinRef}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onTouchCancel={() => (touchStart.current = null)}
        className={`${styles.pin} py-70`}
      >
        <div className="container grid gap-y-50 lg:grid-cols-[minmax(0,680fr)_minmax(0,878fr)] 3xl:[@media(min-height:780px)]:grid-cols-[minmax(0,637fr)_minmax(0,921fr)] lg:items-center 3xl:gap-x-[2.6%] xl:[@media(min-height:640px)_and_(max-height:779px)]:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-[clamp(24px,5.26vw,100px)] xl:[@media(min-height:640px)]:gap-[clamp(24px,min(5.26vw,(100svh-620px)*0.5),100px)]">
            <div>
              {/* stepper (unpinned only) */}
              <ol className="mb-30 flex gap-2 xl:[@media(min-height:640px)]:hidden" aria-label="Regional capabilities">
                {data.layers.map((layer, i) => (
                  <li key={layer.id} className="contents">
                    <button
                      type="button"
                      className="flex-1 cursor-pointer border-t-3 border-[#e4e6ea] pt-2.5 text-left font-museo-sans-500 text-14 leading-[1.2] tracking-[0.04em] text-text-color/45 transition-colors duration-280 aria-[current=step]:border-primary aria-[current=step]:text-primary"
                      aria-current={i === active ? "step" : undefined}
                      aria-label={`${i + 1} of ${total}: ${layer.title}`}
                      onClick={() => setActive(i)}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </button>
                  </li>
                ))}
              </ol>

              {/* progress rail (pinned only) */}
              <div className="relative xl:[@media(min-height:640px)]:pl-[clamp(24px,2.37vw,45px)]">
                <span
                  className="absolute top-2 left-0 hidden h-[clamp(84px,6.26vw,119px)] w-1.25 overflow-hidden rounded-[50px] bg-text-color/10 xl:[@media(min-height:640px)]:block"
                  aria-hidden="true"
                >
                  <motion.span className="absolute inset-x-0 top-0 rounded-[50px] bg-primary" style={{ height: fillHeight }} />
                </span>
                <div className="grid">
                  {data.layers.map((layer, i) => (
                    <div key={layer.id} className={layerClass(i === active)}>
                      <h3 className="text-subtitle text-text-color">{layer.heading}</h3>
                      <p className="mt-5 text-description text-text-color/60 max-w-[45ch]">{layer.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="grid items-end">
                {data.layers.map((layer, i) => {
                  const play = i === active && inView;
                  return (
                    <div
                      key={layer.id}
                      role="group"
                      aria-label={layer.title}
                      className={`${layerClass(i === active)} grid grid-cols-[auto_1px_minmax(0,1fr)] items-end gap-x-30`}
                    >
                      <p>
                        <span className="flex items-baseline gap-2 font-museo-sans-300 text-primary tracking-[0.006em]">
                          <Figure value={layer.lead.value} play={play} className="text-60 leading-[1.2]" />
                          {layer.lead.unit && <span className="text-30 leading-none">{layer.lead.unit}</span>}
                        </span>
                        <span className="mt-2.5 block text-16 uppercase leading-[130%] tracking-[0.0225em] text-text-color/60">
                          {layer.lead.label && <span className="block font-museo-sans-300">{layer.lead.label}</span>}
                          <span className="block font-museo-sans-700">{layer.lead.labelBold}</span>
                        </span>
                      </p>

                      <span className="self-stretch bg-linear-to-b from-text-color/0 to-text-color/15" aria-hidden="true" />

                      <ul className={`flex flex-col md:pt-[clamp(18px,1.37vw,26px)] ${layer.facts.length >= 4 ? "gap-1.5" : "gap-20"}`}>
                        {layer.facts.map((fact) => (
                          <li key={fact.label} className="flex flex-wrap items-baseline gap-x-1">
                            {fact.value && (
                              <Figure
                                value={fact.value}
                                play={play}
                                still={fact.still}
                                className="font-museo-sans-300 text-30 leading-[1.3] text-primary tracking-[0.01em]"
                              />
                            )}
                            <span className="text-description text-text-color/60">
                              {fact.label}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>

              <ul
                className="mt-30 flex flex-wrap gap-3.5 sm:gap-30 border-t border-border-color pt-30"
                aria-label="Map key"
              >
                {data.legend.map((item) => (
                  <li
                    key={item.kind}
                    className="flex items-center gap-2 font-museo-sans-300 text-15 leading-none tracking-[0.024em] text-text-color/70"
                  >
                    {item.kind === "upcoming" ? (
                      // dashed ring icon: 15px from 3xl, 12px below
                      <Image src="/assets/icons/upcoming.svg" alt="" width={15} height={15} aria-hidden="true" className="size-3 flex-none 3xl:size-3.75" />
                    ) : (
                      <span
                        className="size-2.5 flex-none rounded-full bg-(--mk)"
                        style={{ "--mk": KIND_COLOR[item.kind] } as CSSProperties}
                        aria-hidden="true"
                      />
                    )}
                    {item.label}
                  </li>
                ))}
              </ul>

              {/* inactive chapters are inert */}
              <div className="mt-40 grid">
                {data.layers.map((layer, i) => (
                  <div
                    key={layer.id}
                    className={`${layerClass(i === active)} flex flex-wrap content-start gap-2.5`}
                    inert={i !== active}
                  >
                    {layer.buttons.map((button) => (
                      <CommonButton key={button.label} label={button.label} href={button.href} variant="outline-dark" />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* map first when stacked */}
          <div className="-order-1 min-w-0 lg:order-0">
            <RegionMap data={data} layer={data.layers[active].id} inView={inView} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegionStage;
