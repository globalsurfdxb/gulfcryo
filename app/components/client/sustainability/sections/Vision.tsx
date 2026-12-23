import Image from "next/image";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import ScrollZoomImage from "@/app/components/common/ScrollZoomImage";
import type { VisionData } from "../types";

const Vision = ({ data }: { data: VisionData }) => {
  return (
    <section className="pt-140">
      <div className="container">
        <div className="grid gap-60 pt-30 min-[1900px]:pt-[31px] lg:flex lg:items-center">
          <Reveal className="flex shrink-0 items-start gap-50">
            <Image src={data.quote} alt="" aria-hidden="true" width={70} height={62} className="-mt-[31px] h-auto w-[50px] shrink-0 lg:w-[70px]" />
            <div
              style={{ maskImage: `url(${data.mask})`, WebkitMaskImage: `url(${data.mask})` }}
              className="relative aspect-[327/328] w-[min(327px,60vw)] shrink-0 [mask-repeat:no-repeat] [mask-size:100%_100%]"
            >
              <ScrollZoomImage src={data.image} alt={data.imageAlt} amount={0.15} sizes="327px" />
            </div>
          </Reveal>

          <div className="min-w-0 flex-1">
            <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} />
            <Reveal index={1}>
              <p className="mt-30 text-description text-text-color/60">{data.description}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Vision;
