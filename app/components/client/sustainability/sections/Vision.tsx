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
        <div className="grid gap-50 max-lg:border-b max-lg:border-[#1C1C1C4D] max-lg:pb-140 lg:grid-cols-[auto_minmax(0,1fr)] lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-60 lg:gap-y-0 lg:pt-30 min-[1900px]:pt-[31px]">
          <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} className="lg:col-start-2 lg:row-start-2" />

          <Reveal className="flex items-start gap-50 lg:col-start-1 lg:row-span-full lg:self-center">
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

          <Reveal index={1} className="lg:col-start-2 lg:row-start-3 lg:pt-30">
            <p className="text-description text-text-color/60">{data.description}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Vision;
