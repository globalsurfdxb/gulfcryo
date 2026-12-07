"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useReduceMotion } from "@/app/components/common/motionMode";
import { capabilityData } from "../data";
import styles from "./RegionStage.module.css";

type Network = typeof capabilityData.network;
type Market = Network["markets"][number];
type LayerId = Network["layers"][number]["id"];
type Point = [number, number];
type Kind = "asu" | "co2" | "atc" | "plant" | "site";
// on: brought forward, dim: held back, idle: as drawn
type State = "on" | "dim" | "idle";

type Props = {
  data: Network;
  // the active chapter decides what the map brings forward
  layer: LayerId;
  // false off-screen, so loops rest
  inView: boolean;
};

// colour per capability (dots + legend)
export const KIND_COLOR: Record<Kind, string> = {
  asu: "#6181b4", // air separation unit
  co2: "#679f16", // CO2 recovery plant
  atc: "#f96e46", // Applications & Technology Center
  plant: "#bb7733", // production plant
  site: "#5b5e61", // filling & distribution site
};

// the capabilities the innovation chapter is about
const INNOVATION: Kind[] = ["co2", "atc", "plant"];

// shared pill border gradient
const RING_ID = "rs-pill-ring";

const vars = (values: Record<string, string | number>) => values as CSSProperties;

// image pixel to percent
const percent = (value: number, total: number) => Number(((value / total) * 100).toFixed(3));

// gentle arc; bend 0 is straight
const arc = (a: Point, b: Point, bend: number) => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const cx = (a[0] + b[0]) / 2 - dy * bend;
  const cy = (a[1] + b[1]) / 2 + dx * bend;
  return `M${a[0]},${a[1]} Q${cx.toFixed(1)},${cy.toFixed(1)} ${b[0]},${b[1]}`;
};

// facility dots in rows from the market anchor
const buildMarkers = (market: Market) => {
  const f = market.facilities;
  const list: { kind: Kind; upcoming: boolean }[] = [];
  const add = (kind: Kind, count: number, upcoming = false) => {
    for (let i = 0; i < count; i++) list.push({ kind, upcoming });
  };
  // left to right: sites, then capabilities
  add("site", f.sites);
  add("asu", f.asu);
  add("asu", f.asuUpcoming, true);
  add("co2", f.co2);
  add("co2", f.co2Upcoming, true);
  add("atc", f.atc);
  add("plant", f.plant);
  // left-edge rows are laid out from the end
  if (market.dots.toward[0] < market.dots.front[0]) list.reverse();

  // up to six per row, else two even rows
  const perRow = list.length > 6 ? Math.ceil(list.length / 2) : list.length;
  return list.map((marker, i) => ({ ...marker, col: i % perRow, row: Math.floor(i / perRow) }));
};

// platform edge vectors (measured on region.jpg)
const deg = (angle: number) => (angle * Math.PI) / 180;
const unit = (angle: number): Point => [Math.cos(deg(angle)), Math.sin(deg(angle))];
const OUT = { right: unit(28), left: unit(180 - 24) };

// front corner to first dot (image px)
const FIRST_ALONG = 13;
// edge line to platform outline (image px)
const OUTLINE = 1.5;

// dots start and direction per market
const dotsLayout = (market: Market) => {
  const [fx, fy] = market.dots.front;
  const [tx, ty] = market.dots.toward;
  const edge = tx < fx ? "left" : "right";
  const length = Math.hypot(tx - fx, ty - fy);
  const along: Point = [(tx - fx) / length, (ty - fy) / length];
  const down: Point = edge === "right" ? [-along[1], along[0]] : [along[1], -along[0]];
  const start: Point = [fx + along[0] * FIRST_ALONG + down[0] * OUTLINE, fy + along[1] * FIRST_ALONG + down[1] * OUTLINE];
  return { start, along, out: OUT[edge], down };
};

// facilities per market, for the lifted pill
const summarise = (f: Market["facilities"]) => {
  const parts: string[] = [];
  if (f.asu) parts.push("Air separation");
  else if (f.asuUpcoming) parts.push("Air separation (upcoming)");
  if (f.co2) parts.push("CO₂ recovery");
  else if (f.co2Upcoming) parts.push("CO₂ recovery (upcoming)");
  if (f.atc) parts.push("ATC");
  if (f.plant) parts.push("Production plant");
  if (f.sites) parts.push("Filling & Distribution");
  return parts.join(" · ");
};

// upcoming: the legend's dashed ring, tinted per capability
const UPCOMING_MARKER = "mask-[url(/assets/icons/upcoming.svg)] mask-contain mask-center mask-no-repeat";

// state classes
const MARKER_STATE: Record<State, string> = {
  on: "scale-130 shadow-[0_0_0_max(2px,0.24cqw)_color-mix(in_srgb,var(--mk)_24%,transparent)]",
  dim: "scale-85 opacity-22",
  idle: "",
};

// dot centre lands on the pin
const PILL_SIDE = {
  right: "left-[calc(var(--x)*1%)] -translate-x-[0.764em]",
  left: "right-[calc((100-var(--x))*1%)] translate-x-[0.764em] flex-row-reverse",
};
// narrow: pills shrink to their dot
const PILL_COMPACT = {
  right: "@max-[560px]:min-h-0 @max-[560px]:gap-0 @max-[560px]:p-[0.45em] @max-[560px]:-translate-x-1/2",
  left: "@max-[560px]:min-h-0 @max-[560px]:gap-0 @max-[560px]:p-[0.45em] @max-[560px]:translate-x-1/2",
};

// below lg the map is too small for the summary to open at its pin: it would cover the
// very markers it describes, so it opens in the corner opposite the market instead
const DETACH_QUERY = "(max-width: 1023.98px)";
const subscribeDetach = (onChange: () => void) => {
  const query = window.matchMedia(DETACH_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const useDetached = () =>
  useSyncExternalStore(subscribeDetach, () => window.matchMedia(DETACH_QUERY).matches, () => false);

const RegionMap = ({ data, layer, inView }: Props) => {
  const { width: W, height: H, markets } = data;
  const mapRef = useRef<HTMLDivElement>(null);
  const revealed = useInView(mapRef, { once: true, amount: 0.35 });
  const reduce = useReduceMotion();
  const detached = useDetached();
  // hovered/focused/tapped market overrides the chapter
  const [lifted, setLifted] = useState<string | null>(null);
  // pills already lifted once; their entrance must not replay
  const [settled, setSettled] = useState<ReadonlySet<string>>(() => new Set());
  if (lifted && !settled.has(lifted)) setSettled(new Set(settled).add(lifted));

  // outside tap releases the lifted market
  useEffect(() => {
    if (!lifted) return;
    const onDown = (event: PointerEvent) => {
      if (!mapRef.current?.contains(event.target as Node)) setLifted(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [lifted]);

  const pins = new Map<string, Point>(markets.map((market) => [market.id, market.pin]));
  const liftedPin = lifted ? pins.get(lifted) : undefined;
  const liftedMarket = lifted ? markets.find((market) => market.id === lifted) : undefined;

  // lifted market first, then chapter
  const markerState = (marketId: string, kind: Kind): State => {
    if (lifted === marketId) return "on";
    if (layer === "production") return "idle";
    if (layer === "distribution") return kind === "site" ? "on" : "dim";
    if (layer === "innovation") return INNOVATION.includes(kind) ? "on" : "dim";
    return "dim";
  };
  const linkState = (from: string, to: string): State => {
    if (lifted && (from === lifted || to === lifted)) return "on";
    return layer === "distribution" ? "on" : "dim";
  };
  const chordState: State = layer === "people" && !lifted ? "on" : "dim";
  const pulseState: State = layer === "distribution" || layer === "people" ? "on" : "idle";

  const links = data.links.flatMap((link, i) => {
    const a = pins.get(link.from);
    const b = pins.get(link.to);
    return a && b ? [{ key: `${link.from}-${link.to}`, d: arc(a, b, link.bend), state: linkState(link.from, link.to), i }] : [];
  });
  const chords = data.chords.flatMap((chord) => {
    const a = pins.get(chord.from);
    const b = pins.get(chord.to);
    return a && b ? [{ key: `${chord.from}-${chord.to}`, d: arc(a, b, chord.bend) }] : [];
  });

  return (
    <div
      ref={mapRef}
      // cqw sizes; dot rounded to whole px
      className="@container relative [--rs-mk-gap:clamp(1.5px,0.38cqw,3.5px)] [--rs-mk-row:clamp(5px,0.87cqw,8px)] [--rs-mk-step:clamp(5px,0.87cqw,8px)] [--rs-mk:clamp(3.2px,0.565cqw,5.2px)] [--rs-pill:clamp(10px,1.629cqw,15px)]"
      data-revealed={revealed}
      data-inview={inView}
      style={{ aspectRatio: `${W} / ${H}` }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setLifted(null);
      }}
      onClick={(event) => {
        // tap on empty map
        if (!(event.target as HTMLElement).closest("[data-market]")) setLifted(null);
      }}
    >
      {/* shared pill border gradient; must stay rendered */}
      <svg className="absolute size-0 overflow-hidden" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={RING_ID} x1="0.5" y1="0" x2="0.5" y2="1">
            <stop stopColor="#365888" stopOpacity="0" />
            <stop offset="0.5" stopColor="#365888" stopOpacity="0.8" />
            <stop offset="1" stopColor="#365888" stopOpacity="0" />
            {!reduce && inView && (
              <animateTransform
                attributeName="gradientTransform"
                type="rotate"
                from="0 0.5 0.5"
                to="360 0.5 0.5"
                dur="4s"
                repeatCount="indefinite"
              />
            )}
          </linearGradient>
        </defs>
      </svg>

      <Image
        src={data.image}
        alt={data.imageAlt}
        fill
        sizes="(min-width: 1024px) 58vw, 100vw"
        draggable={false}
        className="pointer-events-none select-none"
      />

      {/* bottom fade into the page (design: 715 × 77 frame) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-[4.5%] bottom-0 left-[21%] z-1 h-[15%] bg-linear-to-t from-white to-white/0"
      />

      {/* image pixel space; overflow visible for rings */}
      <svg
        className="pointer-events-none absolute inset-0 z-1 size-full overflow-visible"
        viewBox={`0 0 ${W} ${H}`}
        aria-hidden="true"
        focusable="false"
      >
        {/* conceptual connections, not routes */}
        <g>
          {links.map((link) => (
            <path
              key={link.key}
              d={link.d}
              className={`fill-none stroke-primary/45 stroke-[2.6] transition-opacity duration-380 [stroke-linecap:round] @max-[560px]:stroke-[4.5] ${link.state === "on" ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </g>
        {/* supply flow */}
        <g>
          {links.map((link) => (
            <g key={link.key} style={vars({ "--i": link.i })}>
              <path className={`${styles.flow} ${styles.flowHalo}`} d={link.d} data-state={link.state} />
              <path className={styles.flow} d={link.d} data-state={link.state} />
            </g>
          ))}
        </g>
        {/* shared expertise (people chapter) */}
        <g>
          {chords.map((chord) => (
            <path key={chord.key} className={styles.chord} d={chord.d} data-state={chordState} />
          ))}
        </g>
        {/* market pulse rings */}
        <g>
          {markets.map((market, i) => (
            <circle
              key={market.id}
              className={styles.pulse}
              cx={market.pin[0]}
              cy={market.pin[1]}
              r={30}
              data-state={pulseState}
              style={vars({ "--i": i })}
            />
          ))}
        </g>
      </svg>

      {/* lifted market ring, keyed to re-animate */}
      {liftedPin && (
        <span
          key={lifted}
          aria-hidden="true"
          className={`${styles.ringIn} pointer-events-none absolute top-[calc(var(--y)*1%)] left-[calc(var(--x)*1%)] z-1 w-[24.3%] -translate-1/2`}
          style={vars({ "--x": percent(liftedPin[0], W), "--y": percent(liftedPin[1], H) })}
        >
          <Image
            src="/assets/icons/big-ring-region.svg"
            alt=""
            width={225}
            height={224}
            unoptimized
            draggable={false}
            className={`${styles.breathe} block h-auto w-full select-none`}
          />
        </span>
      )}

      {/* capability dots */}
      {markets.map((market, marketIndex) => {
        const { start, along, out, down } = dotsLayout(market);
        return buildMarkers(market).map((marker, i) => (
          <span
            key={`${market.id}-${i}`}
            aria-hidden="true"
            // off the edge, then along and out
            className={`${styles.arrive} pointer-events-none absolute top-[calc(var(--y)*1%+(var(--rs-mk)/2+var(--rs-mk-gap))*var(--ny)+var(--c)*var(--rs-mk-step)*var(--ay)+var(--r)*var(--rs-mk-row)*var(--oy))] left-[calc(var(--x)*1%+(var(--rs-mk)/2+var(--rs-mk-gap))*var(--nx)+var(--c)*var(--rs-mk-step)*var(--ax)+var(--r)*var(--rs-mk-row)*var(--ox))] z-2 size-[round(var(--rs-mk),1px)] -translate-1/2 rounded-full transition-[opacity,scale,box-shadow] duration-280 ease-[cubic-bezier(0.4,0,0.2,1)] bg-(--mk) ${marker.upcoming ? UPCOMING_MARKER : ""} ${MARKER_STATE[markerState(market.id, marker.kind)]}`}
            style={vars({
              "--mk": KIND_COLOR[marker.kind],
              "--x": percent(start[0], W),
              "--y": percent(start[1], H),
              "--ax": along[0].toFixed(4),
              "--ay": along[1].toFixed(4),
              "--ox": out[0].toFixed(4),
              "--oy": out[1].toFixed(4),
              "--nx": down[0].toFixed(4),
              "--ny": down[1].toFixed(4),
              "--c": marker.col,
              "--r": marker.row,
              "--d": 420 + marketIndex * 45 + i * 14,
            })}
          />
        ));
      })}

      {/* facility is a target too */}
      {markets.map((market) => (
        <span
          key={market.id}
          aria-hidden="true"
          data-market={market.id}
          className="absolute top-[calc(var(--y)*1%)] left-[calc(var(--x)*1%)] z-2 h-[8cqw] w-[9cqw] -translate-1/2 cursor-pointer rounded-full"
          style={vars({ "--x": percent(market.site[0], W), "--y": percent(market.site[1], H) })}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") setLifted(market.id);
          }}
          onClick={() => setLifted(market.id)}
        />
      ))}

      {/* detached summary (below lg): diagonally opposite the market, so the ring and its dots stay clear */}
      <AnimatePresence>
        {detached && liftedMarket && (
          <motion.div
            key={liftedMarket.id}
            aria-hidden="true"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: liftedMarket.pin[1] / H > 0.5 ? -6 : 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
            className={`pointer-events-none absolute z-5 flex max-w-[64%] items-start gap-[0.2667em] rounded-[1em] bg-primary px-[0.5333em] py-[0.5em] font-museo-sans-300 text-(length:--rs-pill) leading-[1.35] tracking-[0.024em] text-white shadow-[0_0.4em_1.2em_rgb(19_41_66/0.18)] ${
              liftedMarket.pin[1] / H > 0.5 ? "top-[2%]" : "bottom-[2%]"
            } ${liftedMarket.pin[0] / W > 0.5 ? "left-[2%]" : "right-[2%]"}`}
          >
            <span className="mt-[0.444em] size-[round(0.462em,1px)] flex-none rounded-full bg-secondary" />
            <span className="flex items-start gap-[0.45em]">
              <span className="whitespace-nowrap">{liftedMarket.name}</span>
              <span className="my-[0.2em] w-px flex-none self-stretch bg-current opacity-50" />
              <span>{summarise(liftedMarket.facilities)}</span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* country pills, sized in em */}
      <ul className="contents">
        {markets.map((market, i) => {
          const selected = lifted === market.id;
          // opens in place from lg; below lg it stays compact (highlighted) and the summary detaches
          const isLifted = selected && !detached;
          const marked = selected && detached;
          const summary = summarise(market.facilities);
          // near the right edge, open left
          const side = market.side === "left" || (isLifted && market.pin[0] / W > 0.62) ? "left" : "right";
          const room = side === "left" ? percent(market.pin[0], W) : 100 - percent(market.pin[0], W);
          return (
            <li key={market.id} className="contents">
              <button
                type="button"
                data-market={market.id}
                className={`${styles.arrive} absolute top-[calc(var(--y)*1%)] inline-flex min-h-[2em] cursor-pointer gap-[0.2667em] rounded-[1em] px-[0.5333em] text-left font-museo-sans-300 text-(length:--rs-pill) tracking-[0.024em] whitespace-nowrap backdrop-blur-[8.67px] transition-colors duration-280 ease-[cubic-bezier(0.4,0,0.2,1)] before:absolute before:-inset-1.5 before:content-[''] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${PILL_SIDE[side]} ${
                  isLifted
                    ? // capped to the room on its side
                      `${styles.pop} ${side === "left" ? "origin-right" : "origin-left"} z-5 max-w-[max(13em,calc(var(--room)*1cqw-1.5cqw))] -translate-y-[1.175em] items-start bg-primary py-[0.5em] leading-[1.35] text-white`
                    : `${settled.has(market.id) ? styles.settled : ""} z-3 -translate-y-1/2 items-center leading-none ${marked ? "bg-primary text-white" : "bg-primary/16 text-text-color/70"} ${PILL_COMPACT[side]}`
                }`}
                aria-pressed={selected}
                aria-label={`${market.name}: ${summary}`}
                style={vars({
                  "--x": percent(market.pin[0], W),
                  "--y": percent(market.pin[1], H),
                  "--room": room,
                  "--d": 180 + i * 60,
                })}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setLifted(market.id);
                }}
                onFocus={() => setLifted(market.id)}
                onBlur={() => setLifted((current) => (current === market.id ? null : current))}
                onClick={() => setLifted(market.id)}
              >
                {/* gradient border via SVG stroke */}
                <svg className="pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true" focusable="false">
                  <rect
                    width="100%"
                    height="100%"
                    stroke={`url(#${RING_ID})`}
                    className="fill-none [rx:1em] [ry:1em] [stroke-opacity:0.5] [stroke-width:0.87px]"
                  />
                </svg>
                {/* sizes rounded to stay circular */}
                <span
                  className={`size-[round(0.462em,1px)] flex-none rounded-full shadow-[0_0_0.45em_rgb(54_88_136/0.49)] transition-colors duration-280 ${isLifted ? "mt-[0.444em] bg-secondary" : marked ? "bg-secondary" : "bg-primary"}`}
                />
                {/* separator spans a wrapped summary */}
                <span className={`flex items-start gap-[0.45em] ${isLifted ? "" : "@max-[560px]:hidden"}`}>
                  <span>{market.name}</span>
                  {isLifted && (
                    <>
                      <span className="my-[0.2em] w-px flex-none self-stretch bg-current opacity-50" aria-hidden="true" />
                      <span className="whitespace-normal">{summary}</span>
                    </>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default RegionMap;
