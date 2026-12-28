import type { CSSProperties } from "react";
import Reveal from "@/app/components/common/Reveal";
import styles from "./Marquee.module.css";

type Props = {
  words: string[];
  secondsPerWord?: number;
  className?: string;
};

const MIN_WORDS = 4;

const Row = ({ words, hidden = false }: { words: string[]; hidden?: boolean }) => (
  <div aria-hidden={hidden || undefined} className="flex shrink-0 items-baseline">
    {words.map((word, i) => (
      <div key={i} className="flex items-baseline">
        <span className="whitespace-nowrap [&_b,&_strong]:font-museo-sans-500" dangerouslySetInnerHTML={{ __html: word }} />
        <span aria-hidden="true" className="mx-40 inline-block size-[0.12em] rounded-full bg-current" />
      </div>
    ))}
  </div>
);

const Marquee = ({ words, secondsPerWord = 9, className = "" }: Props) => {
  if (!words.length) return null;

  const repeat = Math.ceil(MIN_WORDS / words.length);
  const row = Array.from({ length: repeat }, () => words).flat();

  return (
    <section className={`overflow-hidden ${className}`}>
      <Reveal>
        <div
          style={{ "--duration": `${row.length * secondsPerWord}s` } as CSSProperties}
          className={`${styles.track} flex w-max font-museo-sans-100 text-200 leading-[1.2] text-[#F3F3F3] select-none`}
        >
          <Row words={row} />
          <Row words={row} hidden />
        </div>
      </Reveal>
    </section>
  );
};

export default Marquee;
