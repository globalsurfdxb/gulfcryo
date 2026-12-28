"use client";

import { useState, type PointerEvent } from "react";
import { flushSync } from "react-dom";
import { useLenis } from "lenis/react";

const DESKTOP = "(min-width: 1024px)";
const TOP_GAP = 16;

const useStackedTabs = (prefix: string) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const lenis = useLenis();

  const hover = (event: PointerEvent, index: number) => {
    if (event.pointerType === "mouse" && window.matchMedia(DESKTOP).matches) setActiveIndex(index);
  };

  const select = (tab: HTMLElement, index: number) => {
    flushSync(() => setActiveIndex(index));
    if (window.matchMedia(DESKTOP).matches) return;
    const closing = activeIndex < index ? (document.getElementById(`${prefix}-panel-${activeIndex}`)?.offsetHeight ?? 0) : 0;
    const top = window.scrollY + tab.getBoundingClientRect().top - closing - TOP_GAP;
    const header = top < window.scrollY ? parseFloat(getComputedStyle(tab).scrollMarginTop) : 0;
    if (lenis) lenis.scrollTo(top - header, { duration: 0.8, easing: (t) => 1 - (1 - t) ** 4 });
    else window.scrollTo({ top: top - header, behavior: "smooth" });
  };

  return { activeIndex, setActiveIndex, hover, select };
};

export default useStackedTabs;
