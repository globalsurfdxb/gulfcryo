import Image from "next/image";
import Link from "next/link";

type Props = {
  label: string;
  href: string;
  variant?: "secondary" | "outline" | "outline-dark";
  className?: string;
  // extra classes for the arrow, e.g. "rotate-90" to point it down
  iconClassName?: string;
};

// the icon ships in primary blue; brightness-0 + invert turns it white
const variants = {
  secondary: { button: "bg-secondary border-secondary text-white", icon: "brightness-0 invert" },
  outline: { button: "bg-transparent border-white/10 text-white", icon: "brightness-0 invert" },
  "outline-dark": { button: "bg-transparent border-secondary text-text-color", icon: "" },
};

const CommonButton = ({ label, href, variant = "secondary", className = "", iconClassName = "" }: Props) => {
  const styles = variants[variant];
  return (
    <Link
      href={href}
      className={`group inline-flex w-fit max-h-15 items-center gap-5 rounded-full border px-50 py-5 uppercase transition-colors duration-400 ${styles.button} ${className}`}
    >
      <span className="text-description-2 text-trim text-nowrap">{label}</span>
      <Image
        src="/assets/icons/btn-arrow-right-primary.svg"
        alt=""
        aria-hidden="true"
        width={24}
        height={24}
        className={`size-6 transition-transform duration-300 group-hover:translate-x-0.75 ${styles.icon} ${iconClassName}`}
      />
    </Link>
  );
};

export default CommonButton;
