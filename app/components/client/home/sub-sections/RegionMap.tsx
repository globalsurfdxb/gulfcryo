"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { useInView, useReducedMotion } from "motion/react";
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
  // false while the section is off-screen, so the looping animations rest
  inView: boolean;
};

// one colour per capability, shared by the dots on the map and the legend
export const KIND_COLOR: Record<Kind, string> = {
  asu: "#4a6fc0", // air separation unit
  co2: "#679f16", // CO2 recovery plant
  atc: "#ef6a45", // Applications & Technology Center
  plant: "#b3651e", // production plant
  site: "#45484d", // filling & distribution site
};

// the capabilities the innovation chapter is about
const INNOVATION: Kind[] = ["co2", "atc", "plant"];

// the shared gradient every pill's border is stroked with (one map per page)
const RING_ID = "rs-pill-ring";

// CSS custom properties for an inline style
const vars = (values: Record<string, string | number>) => values as CSSProperties;

// a pixel position on the image as a percentage of its width or height
const percent = (value: number, total: number) => Number(((value / total) * 100).toFixed(3));

// a gentle arc between two pins; bend bows it to one side (0 is straight)
const arc = (a: Point, b: Point, bend: number) => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const cx = (a[0] + b[0]) / 2 - dy * bend;
  const cy = (a[1] + b[1]) / 2 + dx * bend;
  return `M${a[0]},${a[1]} Q${cx.toFixed(1)},${cy.toFixed(1)} ${b[0]},${b[1]}`;
};

// one dot per facility, laid out in rows from the market's dots anchor
const buildMarkers = (market: Market) => {
  const f = market.facilities;
  const list: { kind: Kind; upcoming: boolean }[] = [];
  const add = (kind: Kind, count: number, upcoming = false) => {
    for (let i = 0; i < count; i++) list.push({ kind, upcoming });
  };
  // as in Figma, read left to right on screen: the sites first, then the capabilities
  add("site", f.sites);
  add("asu", f.asu);
  add("asu", f.asuUpcoming, true);
  add("co2", f.co2);
  add("co2", f.co2Upcoming, true);
  add("atc", f.atc);
  add("plant", f.plant);
  // a left-edge row runs right to left from the front corner, so it is laid out from the end
  if (market.dots.toward[0] < market.dots.front[0]) list.reverse();

  // up to six share one row; more are split over two even rows
  const perRow = list.length > 6 ? Math.ceil(list.length / 2) : list.length;
  return list.map((marker, i) => ({ ...marker, col: i % perRow, row: Math.floor(i / perRow) }));
};

// The platforms are drawn in perspective: each one's left front edge falls (about 26-29°) to the
// front corner, its right front edge rises (about 22-25°) away from it (measured on region.jpg).
// along: the direction a row runs, from the front corner up the edge (from the data)
// out: the direction a second row steps, away from the platform (the other edge's slant)
// down: the edge's normal on the ground side; the dots are pushed off the edge along it by half a
// dot plus the gap (--rs-mk-gap, in screen pixels, so the gap stays the same at every size)
const deg = (angle: number) => (angle * Math.PI) / 180;
const unit = (angle: number): Point => [Math.cos(deg(angle)), Math.sin(deg(angle))];
const OUT = { right: unit(28), left: unit(180 - 24) };

// image pixels from the front corner to the first dot, along the edge
const FIRST_ALONG = 13;
// image pixels from the edge line (front corner to far corner) out to the platform's dark bottom
// outline, where the gap is measured from (read off the image's brightness across each edge)
const OUTLINE = 1.5;

// where a market's dots start on the platform's edge (image pixels) and which way they run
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

// what is on the ground in a market, for the lifted pill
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

// ---- classes that change with state ----
const MARKER_STATE: Record<State, string> = {
  on: "scale-130 shadow-[0_0_0_max(2px,0.24cqw)_color-mix(in_srgb,var(--mk)_24%,transparent)]",
  dim: "scale-85 opacity-22",
  idle: "",
};

// a pill opening to the right sits from its left edge, one opening to the left from its right edge;
// either way the padding plus half the dot is pulled back, so the dot's centre lands on the pin
const PILL_SIDE = {
  right: "left-[calc(var(--x)*1%)] -translate-x-[0.764em]",
  left: "right-[calc((100-var(--x))*1%)] translate-x-[0.764em] flex-row-reverse",
};
// too narrow for ten labels: the pills shrink to their dot (until one is lifted)
const PILL_COMPACT = {
  right: "@max-[560px]:min-h-0 @max-[560px]:gap-0 @max-[560px]:p-[0.45em] @max-[560px]:-translate-x-1/2",
  left: "@max-[560px]:min-h-0 @max-[560px]:gap-0 @max-[560px]:p-[0.45em] @max-[560px]:translate-x-1/2",
};

const RegionMap = ({ data, layer, inView }: Props) => {
  const { width: W, height: H, markets } = data;
  const mapRef = useRef<HTMLDivElement>(null);
  const revealed = useInView(mapRef, { once: true, amount: 0.35 });
  const reduce = useReducedMotion();
  // the market under the pointer (or focused, or tapped) is lifted out of the chapter's state
  const [lifted, setLifted] = useState<string | null>(null);

  // a tap anywhere outside the map lets the lifted market go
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

  // ---- what each part shows: the lifted market first, then the chapter ----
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
      // sizes that follow the map are in cqw: 1cqw is 1% of the map's width. The dot size is rounded to
      // whole pixels where it is used: a fractional size snaps unevenly and draws an oval
      className="@container relative [--rs-mk-gap:clamp(1px,0.217cqw,2px)] [--rs-mk-row:clamp(5px,0.87cqw,8px)] [--rs-mk-step:clamp(5px,0.87cqw,8px)] [--rs-mk:clamp(4px,0.68cqw,6.5px)] [--rs-pill:clamp(10px,1.629cqw,15px)]"
      data-revealed={revealed}
      data-inview={inView}
      style={{ aspectRatio: `${W} / ${H}` }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setLifted(null);
      }}
      onClick={(event) => {
        // a tap on the map itself, away from any market
        if (!(event.target as HTMLElement).closest("[data-market]")) setLifted(null);
      }}
    >
      {/* the pills' gradient border, from ring-region.svg; drawn once here and shared by every pill.
          It turns slowly while the map is on screen (not with reduced motion). Must stay rendered
          (not display: none) for the pills to use it */}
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

      {/* lines and rings share the image's pixel space through the viewBox; overflow stays
          visible so the lifted market's rings may reach past the image */}
      <svg
        className="pointer-events-none absolute inset-0 z-1 size-full overflow-visible"
        viewBox={`0 0 ${W} ${H}`}
        aria-hidden="true"
        focusable="false"
      >
        {/* conceptual regional connections, not pipelines or fixed routes */}
        <g>
          {links.map((link) => (
            <path
              key={link.key}
              d={link.d}
              className={`fill-none stroke-primary/45 stroke-[2.6] transition-opacity duration-380 [stroke-linecap:round] @max-[560px]:stroke-[4.5] ${link.state === "on" ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </g>
        {/* supply in movement: a soft halo with a solid dash on top, travelling from one market to the next */}
        <g>
          {links.map((link) => (
            <g key={link.key} style={vars({ "--i": link.i })}>
              <path className={`${styles.flow} ${styles.flowHalo}`} d={link.d} data-state={link.state} />
              <path className={styles.flow} d={link.d} data-state={link.state} />
            </g>
          ))}
        </g>
        {/* shared expertise across the network (people chapter only) */}
        <g>
          {chords.map((chord) => (
            <path key={chord.key} className={styles.chord} d={chord.d} data-state={chordState} />
          ))}
        </g>
        {/* a ring pulsing out of each market while markets are the subject */}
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

      {/* the ring behind the lifted market (big-ring-region.svg): 224px on the 921px map in Figma,
          so 24.3% of the map's width. Keyed by market, so it scales in again each time another
          one is lifted; then it breathes gently while it stays */}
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

      {/* capability dots under each facility */}
      {markets.map((market, marketIndex) => {
        const { start, along, out, down } = dotsLayout(market);
        return buildMarkers(market).map((marker, i) => (
          <span
            key={`${market.id}-${i}`}
            aria-hidden="true"
            // off the edge by half a dot plus the gap, then c steps along the edge and r steps away from the platform
            className={`${styles.arrive} pointer-events-none absolute top-[calc(var(--y)*1%+(var(--rs-mk)/2+var(--rs-mk-gap))*var(--ny)+var(--c)*var(--rs-mk-step)*var(--ay)+var(--r)*var(--rs-mk-row)*var(--oy))] left-[calc(var(--x)*1%+(var(--rs-mk)/2+var(--rs-mk-gap))*var(--nx)+var(--c)*var(--rs-mk-step)*var(--ax)+var(--r)*var(--rs-mk-row)*var(--ox))] z-2 size-[round(var(--rs-mk),1px)] -translate-1/2 rounded-full transition-[opacity,scale,box-shadow] duration-280 ease-[cubic-bezier(0.4,0,0.2,1)] ${marker.upcoming ? "border-[max(1px,0.13cqw)] border-dashed border-(--mk)" : "bg-(--mk)"} ${MARKER_STATE[markerState(market.id, marker.kind)]}`}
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

      {/* the facility itself is a target too */}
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

      {/* country pills. Figma at 1900 (15px text): 30px tall, 8px side padding, 6.93px dot,
          4px dot-to-text gap; all in em, so the pill scales with the map */}
      <ul className="contents">
        {markets.map((market, i) => {
          const isLifted = lifted === market.id;
          const summary = summarise(market.facilities);
          // a lifted pill near the right edge opens to the left, so it stays on the map
          const side = market.side === "left" || (isLifted && market.pin[0] / W > 0.62) ? "left" : "right";
          const room = side === "left" ? percent(market.pin[0], W) : 100 - percent(market.pin[0], W);
          return (
            <li key={market.id} className="contents">
              <button
                type="button"
                data-market={market.id}
                className={`${styles.arrive} absolute top-[calc(var(--y)*1%)] inline-flex min-h-[2em] cursor-pointer gap-[0.2667em] rounded-[1em] px-[0.5333em] text-left font-museo-sans-300 text-(length:--rs-pill) tracking-[0.024em] whitespace-nowrap backdrop-blur-[8.67px] transition-colors duration-280 ease-[cubic-bezier(0.4,0,0.2,1)] before:absolute before:-inset-1.5 before:content-[''] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${PILL_SIDE[side]} ${
                  isLifted
                    ? // never wider than the room left on the side it opens towards; a summary that wraps keeps
                      // some room above and below. The dot sits on the first line, and that line stays on the pin
                      // (padding 0.5em + half of a 1.35em line), so extra lines grow downwards
                      "z-5 max-w-[max(13em,calc(var(--room)*1cqw-1.5cqw))] -translate-y-[1.175em] items-start bg-primary py-[0.5em] leading-[1.35] text-white"
                    : `z-3 -translate-y-1/2 items-center bg-primary/16 leading-none text-text-color/70 ${PILL_COMPACT[side]}`
                }`}
                aria-pressed={isLifted}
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
                {/* the gradient border (an SVG stroke, since CSS borders cannot take a gradient) */}
                <svg className="pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true" focusable="false">
                  <rect
                    width="100%"
                    height="100%"
                    stroke={`url(#${RING_ID})`}
                    className="fill-none [rx:1em] [ry:1em] [stroke-opacity:0.5] [stroke-width:0.87px]"
                  />
                </svg>
                {/* 6.93px with a soft glow: drop shadow 0 0 6.76px #365888 at 49%. Sizes are rounded to whole
                    pixels so the dot always renders as a true circle */}
                <span
                  className={`size-[round(0.462em,1px)] flex-none rounded-full shadow-[0_0_0.45em_rgb(54_88_136/0.49)] transition-colors duration-280 ${isLifted ? "mt-[0.444em] bg-secondary" : "bg-primary"}`}
                />
                {/* the name and the summary share their first line; the separator is a rule as tall as
                    the summary, so it spans both lines when the summary wraps */}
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
