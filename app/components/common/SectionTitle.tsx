"use client";

import { useRef, type CSSProperties } from "react";
import { useInView } from "motion/react";
import styles from "./SectionTitle.module.css";

type Props = {
  titleOne: string;
  titleTwo?: string;
  light?: boolean;
  className?: string;
};

// word rises out of its mask
const Word = ({ word, index }: { word: string; index: number }) => (
  <span className="mb-[-0.12em] inline-block overflow-hidden pb-[0.12em] align-top">
    <span
      style={{ "--i": index } as CSSProperties}
      className="inline-block origin-bottom-left translate-y-[115%] rotate-[7deg] opacity-0 blur-[6px] transition-[translate,rotate,opacity,filter] delay-[calc(var(--d,0ms)+var(--i)*90ms)] duration-1300 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[shown=true]:translate-y-0 group-data-[shown=true]:rotate-0 group-data-[shown=true]:opacity-100 group-data-[shown=true]:blur-none motion-reduce:translate-y-0 motion-reduce:rotate-0 motion-reduce:opacity-100 motion-reduce:blur-none motion-reduce:transition-none"
    >
      {word}
    </span>
  </span>
);

// real spaces keep text copyable
const Line = ({ text, delay, className }: { text: string; delay: number; className: string }) => {
  const words = text.split(" ");
  return (
    <span style={{ "--d": `${delay}ms` } as CSSProperties} className={className}>
      {words.map((word, i) => (
        <span key={i}>
          <Word word={word} index={i} />
          {i < words.length - 1 && " "}
        </span>
      ))}
    </span>
  );
};

// blade sweeps the line in
const BladeLine = ({ text, delay, className }: { text: string; delay: number; className: string }) => (
  <span style={{ "--d": `${delay}ms` } as CSSProperties} className={`relative w-fit ${className}`}>
    <span className="block transition-[clip-path] delay-(--d) duration-1050 ease-[cubic-bezier(0.77,0,0.175,1)] [clip-path:inset(-0.2em_100%_-0.2em_0)] group-data-[shown=true]:[clip-path:inset(-0.2em_0_-0.2em_0)] motion-reduce:[clip-path:none] motion-reduce:transition-none">
      {text}
    </span>
    {/* blade */}
    <span
      aria-hidden="true"
      className={`${styles.blade} pointer-events-none absolute inset-0 -translate-x-full opacity-0 transition-[translate] delay-(--d) duration-1050 ease-[cubic-bezier(0.77,0,0.175,1)] group-data-[shown=true]:translate-x-0`}
    >
      <span className="absolute inset-y-[-0.12em] right-0 w-0.75 rounded-full bg-secondary shadow-[0_0_18px_4px_var(--color-secondary)]" />
    </span>
  </span>
);

const SectionTitle = ({ titleOne, titleTwo, light = false, className = "" }: Props) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const shown = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });

  return (
    <h2
      ref={ref}
      data-shown={shown}
      className={`group flex flex-col gap-2 uppercase ${light ? "text-white" : "text-text-color"} ${className}`}
    >
      <BladeLine text={titleOne} delay={0} className="section-title" />
      {/* space keeps lines separate words for SEO */}
      {titleTwo && " "}
      {titleTwo && <Line text={titleTwo} delay={570} className="section-title-2" />}
    </h2>
  );
};

export default SectionTitle;
