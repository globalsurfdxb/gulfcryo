import Image, { getImageProps } from "next/image";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import styles from "@/app/components/common/Breathe.module.css";
import intro from "./CoreValues.module.css";
import type { CoreValuesData } from "../types";

const CoreValues = ({ data }: { data: CoreValuesData }) => {
  const mask = `url("${getImageProps({ src: data.image, alt: "", width: 685, height: 679 }).props.src}")`;

  return (
    <section className="overflow-x-clip pt-(--header-h)">
      <div className="container [container-type:inline-size]">
        <div className="grid items-center gap-50 [--visual:min(685px,35.7vw)] lg:grid-cols-[calc(var(--visual)+100px-(100vw-100cqw)/2)_minmax(0,1fr)] lg:gap-0">
          <div className={`${intro.logo} relative lg:min-h-[calc(var(--visual)*744/685)]`}>
            <div aria-hidden="true" className={`${styles.breathe} relative aspect-[685/744] w-9/10 max-w-[560px] lg:absolute lg:max-w-[685px] lg:top-1/2 lg:left-[calc(-1*(100vw-100cqw)/2)] lg:w-(--visual) lg:-translate-y-1/2 origin-left`}>
              <div
                style={{ maskImage: mask, WebkitMaskImage: mask }}
                className="absolute inset-x-0 top-[5.376%] aspect-[686/679] bg-[linear-gradient(360deg,#F3F3F3_0%,#7A98C2_51.76%,#FFFFFF_100%)] [mask-repeat:no-repeat] [mask-size:100%_100%]"
              >
                <Image preload src={data.image} alt="" fill sizes="(min-width: 1920px) 685px, (min-width: 1024px) 36vw, (min-width: 640px) 560px, 90vw" className="object-cover opacity-60" />
              </div>
              <div className="absolute top-0 left-0 h-[43.01%] w-[93.84%] bg-[linear-gradient(180deg,#FFFFFF_0%,rgba(255,255,255,0)_100%)]" />
              <div className="absolute bottom-[2.823%] left-0 h-[33.737%] w-[93.84%] bg-[linear-gradient(0deg,#FFFFFF_0%,rgba(255,255,255,0)_100%)]" />
              <div className="absolute right-0 bottom-0 h-[94.624%] w-[64.27%] bg-[linear-gradient(90deg,rgba(255,255,255,0)_0%,#FFFFFF_100%)]" />
            </div>
          </div>

          <div>
            <SectionTitle as="h1" titleOne={data.titleOne} titleTwo={data.titleTwo} />
            <Reveal index={1}>
              <p className="mt-30 max-w-[819px] text-description-3 text-text-color/60">{data.description}</p>
            </Reveal>
          </div>
        </div>
        <hr className={`${intro.rule} mt-30 lg:mt-50 border-[#1C1C1C1A] min-[1900px]:mt-[52px]`} />
      </div>
    </section>
  );
};

export default CoreValues;
