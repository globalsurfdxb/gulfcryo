export type FieldTone = "light" | "dark";

export const fieldTones = {
  light: {
    control: "text-white/60 focus:text-white [--autofill-text-color:#fff] border-white/20 hover:border-white/60 focus:border-white",
    invalid: "border-[#FFD2D2] hover:border-[#FFD2D2] focus:border-[#FFD2D2]",
    label: "text-white/60 peer-focus:text-white",
    error: "text-[#FFD2D2]",
  },
  dark: {
    control: "text-text-color [--autofill-text-color:#1C1C1C] border-[#1C1C1C33] hover:border-[#1C1C1C66] focus:border-secondary",
    invalid: "border-[#D92D20] hover:border-[#D92D20] focus:border-[#D92D20]",
    label: "text-text-color/60 peer-focus:text-text-color",
    error: "text-[#D92D20]",
  },
};

export const controlBase =
  "peer block w-full rounded-none border-0 border-b bg-transparent pt-20 pb-[9px] text-description outline-none placeholder:text-transparent transition-colors duration-300";

export const labelBase =
  "pointer-events-none absolute left-0 top-20 origin-top-left select-none text-description transition-[translate,scale,color] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] calm:transition-none " +
  "peer-focus:-translate-y-[115%] peer-focus:scale-[0.85] peer-[:not(:placeholder-shown)]:-translate-y-[115%] peer-[:not(:placeholder-shown)]:scale-[0.85]";
