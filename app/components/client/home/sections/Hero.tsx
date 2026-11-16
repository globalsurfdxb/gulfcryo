import Image from "next/image";
import { heroData } from "../data";
import CommonButton from "@/app/components/common/CommonButton";

type Props = {
  data: typeof heroData;
};

const Hero = ({ data }: Props) => {
  return (
    <section className="relative h-svh overflow-hidden">
      <Image
        src={data.image}
        alt={data.imageAlt}
        fill
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        className="object-cover"
      />
      {/* Figma fill order (top → bottom): blue gradient, 50% black, image — first CSS background paints on top */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(54,89,137,0)_0%,rgba(19,41,66,0.9)_100%),linear-gradient(0deg,rgba(0,0,0,0.5),rgba(0,0,0,0.5))]" />

      <div className="container relative flex h-full flex-col justify-end pb-140">
        <h1 className="hero-title text-white uppercase mb-50 flex flex-col gap-[7px]">
          <span className="inline-flex w-fit">{data.titleLineOne}</span>
          <span className="inline-flex">{data.titleLineTwo}</span>
        </h1>
        <div className="flex flex-wrap gap-2.5">
          {data.buttons.map((button) => (
            <CommonButton key={button.label} label={button.label} href={button.href} variant={button.variant} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
