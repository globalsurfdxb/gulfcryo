import type { PointerEvent } from "react";

// shared button motion: hover fill slides in from the left and leaves to the right.
// Pair with a `before:bg-*` colour for the fill; needs `relative` and rounded corners.
export const BUTTON_FX =
  "isolate overflow-hidden cursor-pointer " +
  "[transition:color_400ms_cubic-bezier(0.4,0,0.2,1),border-color_400ms_cubic-bezier(0.4,0,0.2,1)] " +
  "before:absolute before:inset-0 before:-z-1 before:origin-right before:scale-x-0 before:rounded-[inherit] before:transition-[scale] before:duration-400 before:ease-[cubic-bezier(0.65,0,0.35,1)] before:content-[''] " +
  "hover:before:origin-left hover:before:scale-x-100 focus-visible:before:origin-left focus-visible:before:scale-x-100 " +
  "motion-reduce:transition-none motion-reduce:before:transition-none";

// press: scale to 97%, always completes even on a quick click
const PRESS_DOWN = { duration: 130, easing: "cubic-bezier(0.4,0,0.2,1)" };
const PRESS_UP = { duration: 220, easing: "cubic-bezier(0.34,1.56,0.64,1)" };
const presses = new WeakMap<Element, Animation>();

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const pressDown = (event: PointerEvent<HTMLElement>) => {
  if (event.button !== 0 || reduced()) return;
  const el = event.currentTarget;
  presses.get(el)?.cancel();
  presses.set(el, el.animate([{ scale: 1 }, { scale: 0.97 }], { ...PRESS_DOWN, fill: "forwards" }));
};

const pressUp = (event: PointerEvent<HTMLElement>) => {
  const el = event.currentTarget;
  const down = presses.get(el);
  if (!down) return;
  presses.delete(el);
  // let the press finish, then spring back
  down.finished
    .then(() => {
      el.animate([{ scale: 0.97 }, { scale: 1 }], PRESS_UP);
      down.cancel();
    })
    .catch(() => {});
};

// spread onto the button/link
export const pressHandlers = {
  onPointerDown: pressDown,
  onPointerUp: pressUp,
  onPointerLeave: pressUp,
  onPointerCancel: pressUp,
};
