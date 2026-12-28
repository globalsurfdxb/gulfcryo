const EASE = [0.16, 1, 0.3, 1] as const;

export const LINES = {
  hidden: {},
  shown: (step: number = 0.07) => ({ transition: { staggerChildren: step } }),
  gone: { opacity: 0, y: -10, transition: { duration: 0.18 } },
};

export const LINE = {
  hidden: { opacity: 0, y: 28, clipPath: "inset(0% 0% 100% 0%)" },
  shown: { opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.7, ease: EASE }, transitionEnd: { clipPath: "none" } },
};
