"use client";

import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { chairmanData } from "../data";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import RichText from "@/app/components/common/RichText";

type Props = {
  data: typeof chairmanData;
};

const useFullWidthGap = () => {
  const figureRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const figure = figureRef.current;
    const content = contentRef.current?.firstElementChild as HTMLElement | null;
    if (!figure || !content) return;

    const top = (el: HTMLElement) => {
      let y = 0;
      for (let node: HTMLElement | null = el; node; node = node.offsetParent as HTMLElement | null) y += node.offsetTop;
      return y;
    };
    const bottom = (el: HTMLElement) => top(el) + el.offsetHeight;
    const measure = () => {
      const items = [...(content.children as HTMLCollectionOf<HTMLElement>)];
      items.forEach((el) => (el.style.marginTop = ""));
      if (getComputedStyle(figure).float === "none") return;

      const gap = parseFloat(getComputedStyle(content).marginTop);
      const figureBottom = bottom(figure);
      for (let i = 1; i < items.length; i++) {
        const el = items[i];
        if (top(el) < figureBottom) continue;
        const prevBottom = bottom(items[i - 1]);
        el.style.marginTop = `${Math.max(prevBottom, figureBottom) + gap - prevBottom}px`;
        break;
      }
    };

    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      if (frame !== -1) frame = requestAnimationFrame(measure);
    };

    measure();
    const observer = new ResizeObserver(schedule);
    observer.observe(figure.parentElement ?? figure);
    document.fonts?.ready.then(schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      frame = -1;
    };
  }, []);

  return { figureRef, contentRef };
};

const STORY_REVEAL = [
  "[&>*]:translate-y-30 [&>*]:opacity-0 [&>*]:transition-[translate,opacity] [&>*]:delay-(--d,0ms) [&>*]:duration-1000 [&>*]:ease-[cubic-bezier(0.16,1,0.3,1)]",
  "[&>[data-shown]]:translate-y-0 [&>[data-shown]]:opacity-100",
  "calm:[&>*]:translate-y-0 calm:[&>*]:opacity-100 calm:[&>*]:transition-none",
].join(" ");

const useStoryReveal = (contentRef: RefObject<HTMLDivElement | null>) => {
  useEffect(() => {
    const items = [...(contentRef.current?.firstElementChild?.children ?? [])] as HTMLElement[];
    let opening = true;
    const observer = new IntersectionObserver(
      (entries) => {
        const start = opening ? 350 : 0;
        opening = false;
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }, i) => {
            const el = target as HTMLElement;
            el.style.setProperty("--d", `${start + i * 140}ms`);
            el.dataset.shown = "";
            observer.unobserve(el);
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [contentRef]);
};

const Chairman = ({ data }: Props) => {
  const { figureRef, contentRef } = useFullWidthGap();
  useStoryReveal(contentRef);

  return (
    <section className="overflow-x-clip bg-cream-background pt-page pb-140">
      <div className="relative container flow-root">
        <div ref={figureRef} className="relative mb-50 aspect-763/755 md:max-lg:mx-auto md:max-lg:w-[85%] lg:float-left lg:mb-0 lg:-mt-[calc(var(--space-140)*55/140)] lg:mr-[calc(50vw-5%-min(763px,39.74vw))] lg:ml-[calc(50%-50vw)] lg:w-[min(763px,39.74vw)]">
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute inset-0 origin-bottom"
              initial={{ opacity: 0, y: "9%", scale: 1.05 }}
              whileInView={{ opacity: 1, y: "0%", scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], opacity: { duration: 0.8, ease: "easeOut" } }}
            >
              <Image
                src={data.image}
                alt={data.name}
                fill
                preload
                sizes="(min-width: 1920px) 763px, (min-width: 1024px) 40vw, (min-width: 768px) 80vw, 100vw"
                className="object-cover object-left-top"
              />
            </motion.div>
          </div>
          <div className="absolute inset-x-0 top-[85.44%] bottom-0 backdrop-blur-[15px] [mask-image:linear-gradient(180deg,transparent,#000_57.28%)]" />
          <div className="absolute -inset-px bg-[linear-gradient(180deg,rgba(243,243,243,0)_48%,#F3F3F3_100%)]" />
          <div className="absolute inset-x-20 bottom-0 md:right-auto md:left-[54%]">
            <Reveal show>
              <p className="font-museo-sans-700 text-32 leading-[1.1875] uppercase text-text-color">{data.name}</p>
            </Reveal>
            <Reveal show index={1}>
              <p className="mt-1 text-description-3 md:whitespace-nowrap text-text-color">{data.role}</p>
            </Reveal>
          </div>
        </div>

        <SectionTitle as="h1" lightFirst titleOne={data.titleOne} titleTwo={data.titleTwo} />
        <div ref={contentRef}>
          <RichText html={data.content} className={`mt-30 lg:mt-50 lg:[&>*]:flow-root ${STORY_REVEAL}`} />
        </div>
      </div>
    </section>
  );
};

export default Chairman;
