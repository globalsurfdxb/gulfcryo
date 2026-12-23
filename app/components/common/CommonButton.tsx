"use client";

import Image from "next/image";
import Link from "next/link";
import { BUTTON_FX, pressHandlers } from "./buttonFx";

type Props = {
  label: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  variant?: "secondary" | "outline" | "outline-dark" | "white";
  // arrow direction; "down" for downloads
  direction?: "right" | "down";
  className?: string;
  // extra arrow classes
  iconClassName?: string;
};

// rest + hover per variant; the hover fill colour is before:bg-*
// brightness-0 invert turns the icon white
const variants = {
  secondary: {
    button: "bg-secondary border-secondary text-white before:bg-white hover:text-primary focus-visible:text-primary",
    icon: "brightness-0 invert group-hover:filter-none group-focus-visible:filter-none",
  },
  outline: {
    button: "bg-transparent border-white/10 text-white before:bg-white hover:border-white hover:text-primary focus-visible:border-white focus-visible:text-primary",
    icon: "brightness-0 invert group-hover:filter-none group-focus-visible:filter-none",
  },
  "outline-dark": {
    button: "bg-transparent border-secondary text-text-color before:bg-secondary hover:text-white focus-visible:text-white",
    icon: "group-hover:brightness-0 group-hover:invert group-focus-visible:brightness-0 group-focus-visible:invert",
  },
  white: {
    button: "bg-white border-white text-text-color before:bg-text-color hover:text-white focus-visible:text-white focus-visible:outline-white!",
    icon: "group-hover:brightness-0 group-hover:invert group-focus-visible:brightness-0 group-focus-visible:invert",
  },
};

// arrow nudges the way it points
const directions = {
  right: "group-hover:translate-x-1 group-focus-visible:translate-x-1",
  down: "rotate-90 group-hover:translate-y-1 group-focus-visible:translate-y-1",
};

const EASE = "duration-400 ease-[cubic-bezier(0.4,0,0.2,1)]";

const CommonButton = ({ label, href, onClick, type = "button", disabled, variant = "secondary", direction = "right", className = "", iconClassName = "" }: Props) => {
  const styles = variants[variant];
  const classes = `group relative inline-flex h-[clamp(35px,60px-(1601px-100vw)*0.03,60px)] w-fit items-center gap-2.5 md:gap-5 rounded-full border px-20 md:px-50 uppercase ${BUTTON_FX} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${styles.button} ${className}`;
  const content = (
    <>
      <span className="text-description-2 text-trim text-nowrap">{label}</span>
      <Image
        src="/assets/icons/btn-arrow-right-primary.svg"
        alt=""
        aria-hidden="true"
        width={24}
        height={24}
        className={`size-5 md:size-6 transition-[filter,translate] ${EASE} calm:transition-none ${styles.icon} ${directions[direction]} ${iconClassName}`}
      />
    </>
  );

  if (!href) {
    return (
      <button type={type} onClick={onClick} disabled={disabled} {...pressHandlers} className={`${classes} disabled:pointer-events-none disabled:opacity-60`}>
        {content}
      </button>
    );
  }

  return (
    <Link href={href} onClick={onClick} {...pressHandlers} className={classes}>
      {content}
    </Link>
  );
};

export default CommonButton;
