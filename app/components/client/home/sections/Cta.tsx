import Image from "next/image";
import { ctaData } from "../data";
import styles from "@/app/components/common/Breathe.module.css";
import ParallaxImage from "@/app/components/common/ParallaxImage";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import CommonButton from "@/app/components/common/CommonButton";

type Props = {
  data: typeof ctaData;
};

const Cta = ({ data }: Props) => {
  return (
    <section className="relative isolate overflow-hidden py-140 lg:py-180">
      <ParallaxImage src={data.image} className="-z-20" />

      {/* overlay; Figma layer order reversed */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(259.14deg,rgba(54,89,137,0)_48.93%,rgba(19,41,66,0.8)_95.96%),linear-gradient(0deg,rgba(0,0,0,0.6),rgba(0,0,0,0.6))]"
      />

      {/* decorative shape */}
      <Image
        src={data.shape}
        alt=""
        aria-hidden="true"
        width={686}
        height={691}
        className={`${styles.breathe} ${styles.more} pointer-events-none absolute top-0 right-0 -z-10 h-full w-auto max-w-none origin-right`}
      />

      <div className="container">
        <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} light />
        <Reveal index={1}>
          <p className="mt-30 lg:mt-40 text-description text-white/80">{data.description}</p>
        </Reveal>
        <Reveal index={2}>
          <div className="mt-30 lg:mt-50 flex flex-wrap gap-2.5">
            {data.buttons.map((button) => (
              <CommonButton key={button.label} label={button.label} href={button.href} variant="outline" />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Cta;
