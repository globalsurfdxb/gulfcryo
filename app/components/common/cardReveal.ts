// card reveal shared by the slider sections: each card rises out of a mask, un-blurs and
// settles in scale. Stagger with `revealTransition(index)`.
export const REVEAL_EASE = [0.16, 1, 0.3, 1] as const;

export const CARD_HIDDEN = {
  opacity: 0,
  y: 80,
  scale: 0.94,
  filter: "blur(6px)",
  clipPath: "inset(20% 0% 0% 0% round 10px)",
};

// filter/clip are dropped once settled so the cards render crisp and unclipped
export const CARD_SHOWN = {
  opacity: 1,
  y: 0,
  scale: 1,
  filter: "blur(0px)",
  clipPath: "inset(0% 0% 0% 0% round 10px)",
  transitionEnd: { filter: "none", clipPath: "none" },
};

// later cards arrive with the fourth, so off-screen ones don't hold the sequence up
export const revealTransition = (index: number) => ({
  duration: 1.2,
  ease: REVEAL_EASE,
  delay: Math.min(index, 3) * 0.15,
});

// trigger once the block is 15% up from the bottom of the screen
export const REVEAL_MARGIN = "0px 0px -15% 0px";
