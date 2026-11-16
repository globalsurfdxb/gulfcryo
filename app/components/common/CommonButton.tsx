import Image from "next/image";
import Link from "next/link";

type Props = {
  label: string;
  href: string;
  variant?: "secondary" | "outline" | "outline-dark";
  className?: string;
  // extra arrow classes, e.g. rotate-90
  iconClassName?: string;
};

// brightness-0 invert turns the icon white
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
      className={`inline-flex h-[clamp(42px,60px-(1601px-100vw)*0.03,60px)] w-fit items-center gap-5 rounded-full border px-50 uppercase ${styles.button} ${className}`}
    >
      <span className="text-description-2 text-trim text-nowrap">{label}</span>
      <Image
        src="/assets/icons/btn-arrow-right-primary.svg"
        alt=""
        aria-hidden="true"
        width={24}
        height={24}
        className={`size-6 ${styles.icon} ${iconClassName}`}
      />
    </Link>
  );
};

export default CommonButton;
