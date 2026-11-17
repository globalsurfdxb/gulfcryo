"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { animate } from "motion/react";
import { useLenis } from "lenis/react";
import { INTRO_MARK, INTRO_WORDMARK } from "./introLogo";
import { HERO_READY_EVENT } from "./events";

const OUT = [0.22, 1, 0.36, 1] as const;
const APERTURE = [0.7, 0, 0.15, 1] as const;
const SILK = [0.45, 0, 0.55, 1] as const;

// the bar shrinks at SHRINK, the O opens at OPEN, the aperture splashes at REVEAL (s)
const SHRINK = 0.6;
// the mark's square in the logo's viewBox
const SQUARE = { x: 0, y: 6.33, w: 46.43, h: 46.75 };
// draw starts as the spring settles
const OPEN = SHRINK + 0.6;
// splash once the O is drawn (0.7s)
const REVEAL = OPEN + 0.85;

// brand intro: a primary bar the width of the logo springs back into the mark's square as the
// wordmark sharpens in beside it; the O opens in the square, then the white splashes open from it
// and the hero comes into focus
const Intro = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const playing = useRef(false);
  const lenisRef = useRef(lenis);

  // lenis can arrive after the intro starts
  useEffect(() => {
    lenisRef.current = lenis;
    if (playing.current) lenis?.stop();
  }, [lenis]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || getComputedStyle(root).display === "none") return;

    const q = <T extends Element>(sel: string) => [...document.querySelectorAll<T>(sel)];
    const panel = root.querySelector<HTMLElement>("[data-panel]")!;
    const crescent = root.querySelector<SVGPathElement>("[data-o]")!;
    const pen = root.querySelector<SVGCircleElement>("[data-pen]")!;
    const logo = root.querySelector<SVGSVGElement>("[data-logo]")!;
    const block = root.querySelector<SVGRectElement>("[data-block]")!;
    const letters = q<SVGPathElement>("[data-letter]");
    const glow = root.querySelector<HTMLElement>("[data-glow]")!;
    const heroImage = q<HTMLElement>('[data-intro="hero-image"]');
    const heroLines = q<HTMLElement>('[data-intro="hero-line"]');
    const heroActions = q<HTMLElement>('[data-intro="hero-actions"]');
    const headerRows = q<HTMLElement>("header > div");

    playing.current = true;
    window.scrollTo(0, 0);
    document.documentElement.style.overflow = "hidden";

    // hidden behind the panel until their turn
    animate(headerRows, { y: "-100%" }, { duration: 0 });

    // every later step starts at its time: a new animation on an element replaces the running one
    const timers: number[] = [];
    const later = (t: number, run: () => void) => timers.push(window.setTimeout(run, t * 1000));

    // the square is a rect inside the logo; "wide" stretches it across the whole logo (viewBox 126 wide)
    const wide = 126 / SQUARE.w;

    // the pen that draws the O: a thick circular stroke around the white crescent, one continuous pass
    const o = crescent.getBBox();
    const size = Math.max(o.width, o.height);
    pen.setAttribute("cx", `${o.x + o.width / 2}`);
    pen.setAttribute("cy", `${o.y + o.height / 2}`);
    pen.setAttribute("r", `${size * 0.3}`);
    pen.setAttribute("stroke-width", `${size * 0.62}`);

    // 1. a primary bar the logo's width comes in, with a breath of cold vapour
    animate(block, { opacity: [0, 1], scaleX: [wide * 0.92, wide] }, { duration: 0.5, delay: 0.1, ease: OUT });
    animate(glow, { opacity: [0, 0.5, 0], scale: [0.3, 1.6] }, { duration: 1.6, delay: 0.1, ease: "easeOut" });

    // 2. it springs back into the square while the wordmark sharpens in beside it
    later(SHRINK, () => animate(block, { scaleX: [wide, 1] }, { type: "spring", stiffness: 170, damping: 14, mass: 1 }));
    const ordered = [...letters].sort((a, b) => a.getBBox().x - b.getBBox().x);
    ordered.forEach((el, i) =>
      animate(el, { opacity: [0, 1], x: [-6, 0], filter: ["blur(4px)", "blur(0px)"] }, { duration: 0.5, delay: SHRINK + 0.1 + i * 0.035, ease: OUT }),
    );

    // 3. the white O is drawn into the square in one sweep
    later(OPEN, () => {
      animate(crescent, { opacity: 1 }, { duration: 0 });
      // once drawn, the mask comes off so no seam is left where the stroke starts and ends
      animate(pen, { strokeDashoffset: [1, 0] }, { duration: 0.7, ease: SILK }).then(() => crescent.removeAttribute("mask"));
    });

    // 4. the white splashes open from the mark while the logo dissolves
    const blockBox = block.getBoundingClientRect();
    const cx = blockBox.left + blockBox.width / 2;
    const cy = blockBox.top + blockBox.height / 2;
    const feather = Math.max(window.innerWidth, window.innerHeight) * 0.12;
    const reach = Math.hypot(Math.max(cx, window.innerWidth - cx), Math.max(cy, window.innerHeight - cy)) + feather;
    const setHole = (r: number) => {
      const m = `radial-gradient(circle at ${cx}px ${cy}px, transparent ${r}px, #000 ${r + feather}px)`;
      panel.style.maskImage = m;
    };
    later(REVEAL, () => {
      animate(-feather, reach, { duration: 1.25, ease: APERTURE, onUpdate: setHole });
      animate(logo, { opacity: 0, scale: 1.04, filter: "blur(6px)" }, { duration: 0.6, ease: SILK });
      animate(glow, { opacity: [0, 0.4, 0], scale: [0.6, 2.2] }, { duration: 1.2, ease: "easeOut" });
    });

    // hero comes into focus through it; only touched once React has hydrated it
    const start = performance.now();
    const at = (t: number) => Math.max(0, t - (performance.now() - start) / 1000);
    const runHero = () => {
      // start states right away, still behind the panel
      animate(heroImage, { scale: 1.2, filter: "blur(4px)" }, { duration: 0 });
      animate([...heroLines, ...heroActions], { opacity: 0 }, { duration: 0 });
      // zooms out as the splash opens and settles just after it
      animate(heroImage, { scale: [1.2, 1], filter: ["blur(4px)", "blur(0px)"] }, { duration: 2.2, delay: at(REVEAL), ease: OUT });
      heroLines.forEach((el, i) =>
        animate(
          el,
          { opacity: [0, 1], y: ["60%", "0%"], clipPath: ["inset(0 0 100% 0)", "inset(0 0 0% 0)"] },
          { duration: 0.9, delay: at(REVEAL + 0.5 + i * 0.12), ease: OUT },
        ),
      );
      animate(heroActions, { opacity: [0, 1], y: [24, 0] }, { duration: 0.8, delay: at(REVEAL + 0.8), ease: OUT });
    };
    const heroWaiting = !("heroReady" in document.documentElement.dataset);
    if (heroWaiting) window.addEventListener(HERO_READY_EVENT, runHero, { once: true });
    else runHero();

    headerRows.forEach((el, i) => animate(el, { y: ["-100%", "0%"] }, { duration: 0.8, delay: REVEAL + 0.6 + i * 0.08, ease: OUT }));

    const done = window.setTimeout(() => {
      playing.current = false;
      root.style.display = "none";
      document.documentElement.style.overflow = "";
      lenisRef.current?.start();
    }, (REVEAL + 1.3) * 1000);

    return () => {
      timers.forEach(window.clearTimeout);
      window.removeEventListener(HERO_READY_EVENT, runHero);
      window.clearTimeout(done);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-100 motion-reduce:hidden"
    >
      <div data-panel className="absolute inset-0 bg-white" />
      {/* above the panel, so the hole never cuts the logo */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        <span
          data-glow
          className="absolute size-[min(70vw,720px)] rounded-full bg-[radial-gradient(circle,rgba(54,88,136,0.35)_0%,rgba(150,190,230,0.18)_40%,rgba(255,255,255,0)_70%)] opacity-0"
        />
        <svg data-logo viewBox="0 0 126 62" className="relative w-[clamp(180px,18vw,320px)] overflow-visible" fill="none">
          <defs>
            <mask id="intro-pen" maskUnits="userSpaceOnUse">
              {/* starts low on the square's bottom edge, just left of centre (~112°) and sweeps anticlockwise: up the right, over the top, down the left (mirrored, then turned) */}
              <circle
                data-pen
                fill="none"
                stroke="#fff"
                pathLength={1}
                strokeDasharray="1 1"
                strokeDashoffset={1}
                className="origin-center rotate-[112deg] -scale-y-100 transform-fill"
              />
            </mask>
          </defs>
          {INTRO_WORDMARK.map((p, i) => (
            <path key={i} data-letter d={p.d} fill={p.fill} className="opacity-0" />
          ))}
          {/* solid bar that becomes the mark's square */}
          <rect
            data-block
            x={SQUARE.x}
            y={SQUARE.y}
            width={SQUARE.w}
            height={SQUARE.h}
            fill={INTRO_MARK.fill}
            className="origin-left opacity-0 transform-fill"
          />
          {/* the white O: the square minus the mark, drawn in through the pen mask */}
          <path
            data-o
            d={`M${SQUARE.x} ${SQUARE.y}h${SQUARE.w}v${SQUARE.h}h-${SQUARE.w}Z ${INTRO_MARK.d}`}
            fill="#fff"
            fillRule="evenodd"
            mask="url(#intro-pen)"
            className="opacity-0"
          />
        </svg>
      </div>
    </div>
  );
};

export default Intro;
