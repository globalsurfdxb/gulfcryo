"use client";

import { Fragment, useLayoutEffect, useRef, useSyncExternalStore, type CSSProperties } from "react";
import { useInView } from "motion/react";
import styles from "./SectionTitle.module.css";

type Props = {
  titleOne: string;
  titleTwo?: string;
  light?: boolean;
  // h1 when the title opens the page
  as?: "h1" | "h2";
  // light line first, bold second (the blade stays on the bold line)
  lightFirst?: boolean;
  className?: string;
};

// word rises out of its mask
const Word = ({ word, index }: { word: string; index: number }) => (
  <span className="mb-[-0.12em] inline-block overflow-hidden pb-[0.12em] align-top">
    <span
      style={{ "--i": index } as CSSProperties}
      className="inline-block origin-bottom-left translate-y-[115%] rotate-[7deg] opacity-0 blur-[6px] transition-[translate,rotate,opacity,filter] delay-[calc(var(--d,0ms)+var(--i)*90ms)] duration-1300 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[shown=true]:translate-y-0 group-data-[shown=true]:rotate-0 group-data-[shown=true]:opacity-100 group-data-[shown=true]:blur-none calm:translate-y-0 calm:rotate-0 calm:opacity-100 calm:blur-none calm:transition-none"
    >
      {word}
    </span>
  </span>
);

// real spaces keep text copyable; "\n" breaks the line
const Line = ({ text, delay, className }: { text: string; delay: number; className: string }) => {
  // word index runs on across lines so the stagger keeps going
  let n = 0;
  return (
    <span style={{ "--d": `${delay}ms` } as CSSProperties} className={className}>
      {text.split("\n").map((row, r) => {
        const words = row.split(" ");
        return (
          <Fragment key={r}>
            {r > 0 && (
              <>
                {" "}
                <br />
              </>
            )}
            {words.map((word, i) => (
              <span key={i}>
                <Word word={word} index={n++} />
                {i < words.length - 1 && " "}
              </span>
            ))}
          </Fragment>
        );
      })}
    </span>
  );
};

// blade sweeps the line in
const BladeLine = ({ text, delay, className }: { text: string; delay: number; className: string }) => {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  // w-fit on wrapped text fills the whole row, so the blade would run past the words.
  // Size the box to the longest rendered line instead, re-measured whenever the row resizes.
  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const textEl = textRef.current;
    const row = wrap?.parentElement;
    if (!wrap || !textEl || !row) return;
    const range = document.createRange();
    const measure = () => {
      wrap.style.width = "";
      range.selectNodeContents(textEl);
      // +1px so sub-pixel rounding never re-wraps the last word
      wrap.style.width = `${Math.ceil(range.getBoundingClientRect().width) + 1}px`;
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    // webfont swap changes line widths
    document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, [text]);

  return (
    <span ref={wrapRef} style={{ "--d": `${delay}ms` } as CSSProperties} className={`relative w-fit max-w-full ${className}`}>
      <span ref={textRef} className="block transition-[clip-path] delay-(--d) duration-950 ease-[cubic-bezier(0.65,0,0.175,1)] [clip-path:inset(-0.2em_100%_-0.2em_0)] group-data-[shown=true]:[clip-path:inset(-0.2em_0_-0.2em_0)] calm:[clip-path:none] calm:transition-none">
        {text}
      </span>
      {/* blade */}
      <span
        aria-hidden="true"
        className={`${styles.blade} pointer-events-none absolute inset-0 -translate-x-full opacity-0 transition-[translate] delay-(--d) duration-950 ease-[cubic-bezier(0.65,0,0.175,1)] group-data-[shown=true]:translate-x-0`}
      >
        <span className="absolute inset-y-[-0.12em] right-0 w-0.75 rounded-full bg-secondary shadow-[0_0_18px_4px_var(--color-secondary)]" />
      </span>
    </span>
  );
};

// phones: start the reveal as soon as the title's top edge enters at the bottom of the screen
const NARROW = "(max-width: 767px)";
const subscribeNarrow = (onChange: () => void) => {
  const mq = window.matchMedia(NARROW);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
const useNarrow = () =>
  useSyncExternalStore(subscribeNarrow, () => window.matchMedia(NARROW).matches, () => false);

const SectionTitle = ({ titleOne, titleTwo, light = false, as: Tag = "h2", lightFirst = false, className = "" }: Props) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const narrow = useNarrow();
  const shown = useInView(ref, { once: true, margin: narrow ? "0px" : "0px 0px -12% 0px" });

  return (
    <Tag
      ref={ref}
      data-shown={shown}
      className={`group flex flex-col gap-1 md:gap-2 uppercase ${light ? "text-white" : "text-text-color"} ${className}`}
    >
      {/* the blade always sweeps the bold line; space keeps lines separate words for SEO */}
      {lightFirst ? (
        <>
          <Line text={titleOne} delay={0} className="section-title-2" />
          {titleTwo && " "}
          {titleTwo && <BladeLine text={titleTwo} delay={510} className="section-title" />}
        </>
      ) : (
        <>
          <BladeLine text={titleOne} delay={0} className="section-title" />
          {titleTwo && " "}
          {titleTwo && <Line text={titleTwo} delay={510} className="section-title-2" />}
        </>
      )}
    </Tag>
  );
};

export default SectionTitle;
