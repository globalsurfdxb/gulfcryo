import ArrowIcon from "./ArrowIcon";

type Props = {
  direction: "prev" | "next";
  onClick: () => void;
  disabled?: boolean;
  // light: for dark / brand backgrounds
  tone?: "dark" | "light";
  className?: string;
};

const NavButton = ({ direction, onClick, disabled = false, tone = "dark", className = "" }: Props) => {
  return (
    <button
      type="button"
      aria-label={direction === "prev" ? "Previous" : "Next"}
      onClick={onClick}
      disabled={disabled}
      className={`flex size-9 md:size-12 3xl:size-15 items-center justify-center rounded-full border transition-colors ${tone === "light" ? "border-white/30 text-white enabled:hover:border-secondary" : "border-secondary text-primary"} duration-300 cursor-pointer enabled:hover:bg-secondary enabled:hover:text-white disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
    >
      <ArrowIcon className={`size-4 md:size-5 3xl:size-6 ${direction === "prev" ? "rotate-180" : ""}`} />
    </button>
  );
};

export default NavButton;
