import { CARD_HIDDEN, CARD_SHOWN } from "@/app/components/common/cardReveal";

export const TEAM_HIDDEN = { ...CARD_HIDDEN, clipPath: "inset(20% 0% 0% 0% round 10px)" };
export const TEAM_SHOWN = { ...CARD_SHOWN, clipPath: "inset(-20% 0% 0% 0% round 10px)" };
