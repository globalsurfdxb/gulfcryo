import Image from "next/image";
import { heroData } from "../data";
import CommonButton from "@/app/components/common/CommonButton";
import HeroReady from "@/app/components/common/HeroReady";
import styles from "@/app/components/common/Drift.module.css";

type Props = {
  data: typeof heroData;
};

const Hero = ({ data }: Props) => {
  return (
    <section className="relative h-svh overflow-hidden">
      <HeroReady />
      {/* intro animates this wrapper, never the img (whose style React owns) */}
      <div data-intro="hero-image" className="absolute inset-0">
        {/* endless slow drift (CSS), separate from the intro's zoom-out on the wrapper */}
        <div className={`${styles.drift} absolute inset-0`}>
          <Image
            src={data.image}
            alt={data.imageAlt}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </div>
      {/* first background paints on top */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(54,89,137,0)_0%,rgba(19,41,66,0.9)_100%),linear-gradient(0deg,rgba(0,0,0,0.5),rgba(0,0,0,0.5))]" />

      <div className="container relative flex h-full flex-col justify-end pb-140">
        <h1 className="hero-title text-white uppercase mb-50 flex flex-col gap-[7px]">
          <span data-intro="hero-line" className="inline-flex w-fit">{data.titleLineOne}</span>{" "}
          <span data-intro="hero-line" className="inline-flex">{data.titleLineTwo}</span>
        </h1>
        <div data-intro="hero-actions" className="flex flex-wrap gap-2.5">
          {data.buttons.map((button) => (
            <CommonButton key={button.label} label={button.label} href={button.href} variant={button.variant} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
