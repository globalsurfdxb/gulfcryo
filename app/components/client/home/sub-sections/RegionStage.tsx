"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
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
  // shown as written instead of counting up (years, and values like "H₂ + CCU")
  still?: boolean;
  className?: string;
};

// A figure that counts up each time its chapter comes on: only its last 100 (500,000 runs from
// 499,900), on a long, soft ease-out. Text without digits ("XX") and still values stay as written.
// The final value is laid out underneath (invisible) to hold the figure's width, so neither it nor
// anything beside it shifts while the digits change; the server renders the final value.
const COUNT_SPAN = 100;

const Figure = ({ value, play, still = false, className = "" }: FigureProps) => {
  const reduce = useReducedMotion();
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

// Where the stage pins: `xl:[@media(min-height:640px)]:` in the classes below, and the same
// query in RegionStage.module.css (which holds the sticky maths the script reads back).
// Anywhere else (`max-xl:` or `[@media(max-height:639.98px)]:`) the stepper changes chapters.

// Every chapter sits in the same grid cell. Pinned, the block is as tall as the tallest one and
// the chapters cross-fade; not pinned, only the chapter on show is laid out, fading in as it arrives.
const layerClass = (on: boolean) =>
  `col-start-1 row-start-1 min-w-0 transition-[opacity,translate] duration-[280ms,520ms] ease-[cubic-bezier(0.4,0,0.2,1),cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none ${
    on
      ? "opacity-100 delay-140 starting:translate-y-3.5 starting:opacity-0"
      : "pointer-events-none translate-y-3.5 opacity-0 max-xl:hidden [@media(max-height:639.98px)]:hidden"
  }`;

// The stage: text and figures on the left, the map on the right.
// Where it is wide and tall enough (see the pinning query in the CSS) it sticks to the screen while
// the page scrolls through one step per chapter; the chapter on show follows the scroll position.
// Anywhere else it sits in the normal flow and the stepper changes the chapter.
const RegionStage = ({ data }: Props) => {
  const total = data.layers.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  // how full the progress rail is, 0 to 1 (a motion value, so scrolling does not re-render)
  const fill = useMotionValue(1 / total);
  // the rail's fill grows in height rather than scale, so its rounded ends keep their shape
  const fillHeight = useTransform(fill, (value) => `${value * 100}%`);
  const inView = useInView(pinRef, { amount: 0.3 });

  useLayoutEffect(() => {
    const track = trackRef.current;
    const pin = pinRef.current;
    if (!track || !pin) return;

    let frame = 0;
    let pinned = false;
    let pad = 0;
    // whether the stage is stuck to the screen right now; the Header listens and stays out of the way
    let engaged = false;
    const setEngaged = (value: boolean) => {
      if (value === engaged) return;
      engaged = value;
      window.dispatchEvent(new CustomEvent(STAGE_PINNED_EVENT, { detail: value }));
    };

    // where the page is within the pinned stretch decides the chapter
    const update = () => {
      frame = 0;
      if (!pinned) return setEngaged(false);
      const rect = track.getBoundingClientRect();
      const pinHeight = pin.offsetHeight;
      const distance = rect.height - pinHeight;
      if (distance <= 0) return setEngaged(false);
      // where the stage rests while pinned (centred; mirrors `top` in the CSS, header aside).
      // Leaving the header out keeps this steady while the header slides, so hiding it cannot
      // in turn un-pin the stage and bring it back
      const rest = Math.max(-pad, (window.innerHeight - pinHeight) / 2);
      setEngaged(rect.top < rest - 2 && rect.bottom > rest + pinHeight + 2);
      const progress = clamp01((rest - rect.top) / distance);
      fill.set(1 / total + progress * (1 - 1 / total));
      setActive(Math.min(total - 1, Math.floor(progress * total)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // the CSS decides whether the stage pins; the track needs the stage's height to size itself
    const measure = () => {
      const style = getComputedStyle(pin);
      pinned = style.position === "sticky";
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
      <div ref={pinRef} className={`${styles.pin} py-70`}>
        {/* Figma (1900): 637px of text, 921px of map; short pinned screens split it evenly */}
        <div className="container grid gap-y-50 lg:grid-cols-[minmax(0,637fr)_minmax(0,921fr)] lg:items-center lg:gap-x-[2.6%] xl:[@media(min-height:640px)_and_(max-height:779px)]:grid-cols-2">
          {/* text to figures: 100px at most (Figma, 1900); short pinned screens give this gap up first */}
          <div className="flex min-w-0 flex-col gap-[clamp(24px,5.26vw,100px)] xl:[@media(min-height:640px)]:gap-[clamp(24px,min(5.26vw,(100svh-620px)*0.5),100px)]">
            <div>
              {/* changes the chapter where the stage is not pinned (hidden while it is) */}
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

              {/* the progress rail beside the heading (pinned only). Figma (1900): 5px wide, 119px tall,
                  fully rounded; the track is text-color/10, the fill primary */}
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

                      {/* Figma: a 1px rule with a linear gradient, #1C1C1C from 0% at the top to its full stop at the bottom */}
                      <span className="self-stretch bg-linear-to-b from-text-color/0 to-text-color/15" aria-hidden="true" />

                      {/* four rows sit closer, so the longest chapter is not much taller than the rest */}
                      {/* Figma: the columns sit on a shared bottom line, 30px either side of the rule, and the rule
                          reaches 26px above the list (the list's top padding, which the rule stretches over) */}
                      <ul className={`flex flex-col pt-[clamp(18px,1.37vw,26px)] ${layer.facts.length >= 4 ? "gap-1.5" : "gap-20"}`}>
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
                className="mt-30 flex flex-wrap gap-30 border-t border-border-color pt-30"
                aria-label="Map key"
              >
                {data.legend.map((item) => (
                  <li
                    key={item.kind}
                    // Figma: 10×10 key, 8px to the text; 15px Museo Sans 300, leading 1, tracking 0.024em, text-color/70
                    className="flex items-center gap-2 font-museo-sans-300 text-15 leading-none tracking-[0.024em] text-text-color/70"
                  >
                    <span
                      className={
                        item.kind === "upcoming"
                          ? "size-2.5 flex-none rounded-full border-[1.5px] border-dashed border-[#45484d]"
                          : "size-2.5 flex-none rounded-full bg-(--mk)"
                      }
                      style={item.kind === "upcoming" ? undefined : ({ "--mk": KIND_COLOR[item.kind] } as CSSProperties)}
                      aria-hidden="true"
                    />
                    {item.label}
                  </li>
                ))}
              </ul>

              {/* only the chapter on show can be reached; the others are inert */}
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

          {/* stacked, the map comes first */}
          <div className="-order-1 min-w-0 lg:order-0">
            <RegionMap data={data} layer={data.layers[active].id} inView={inView} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegionStage;
