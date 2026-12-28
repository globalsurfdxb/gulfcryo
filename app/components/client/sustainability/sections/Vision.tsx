import Image from "next/image";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import ScrollZoomImage from "@/app/components/common/ScrollZoomImage";
import styles from "@/app/components/common/Breathe.module.css";
import type { VisionData } from "../types";

const Vision = ({ data }: { data: VisionData }) => {
  return (
    <section className="pt-50 lg:pt-140">
      <div className="container">
        <div className="grid gap-50 lg:gap-60 lg:pt-30 min-[1900px]:pt-[31px] lg:flex lg:items-center">
          <div className="min-w-0 flex-1">
            <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} />
            <Reveal index={1}>
              <p className="mt-30 text-description text-text-color/60">{data.description}</p>
            </Reveal>
          </div>

          <Reveal className="flex shrink-0 items-start gap-50 lg:order-first">
            <Image src={data.quote} alt="" aria-hidden="true" width={70} height={62} className="h-auto w-[50px] shrink-0 lg:-mt-[31px] lg:w-[70px]" />
            <div className="relative aspect-[327/328] w-[min(327px,60vw)] shrink-0 overflow-hidden">
              <ScrollZoomImage src={data.image} alt={data.imageAlt} amount={0.15} sizes="327px" />
              <div
                aria-hidden="true"
                style={{ maskImage: `linear-gradient(#000,#000),url(${data.mask})`, WebkitMaskImage: `linear-gradient(#000,#000),url(${data.mask})` }}
                className={`${styles.soft} pointer-events-none absolute inset-0 scale-[1.012] bg-white [mask-composite:exclude] [mask-repeat:no-repeat] [mask-size:100%_100%]`}
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Vision;
