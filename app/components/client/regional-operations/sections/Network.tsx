import Image from "next/image";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import type { NetworkData } from "../types";

const Network = ({ data }: { data: NetworkData }) => {
  const run = [...data.images, ...data.images];

  return (
    <section className="overflow-x-clip pb-140">
      <div className="container">
        <div className="flex flex-col gap-20 md:flex-row md:items-end md:justify-between md:gap-60">
          <SectionTitle lightFirst titleOne={data.titleOne} titleTwo={data.titleTwo} />
          <Reveal index={1}>
            <p className="max-w-[510px] text-description text-text-color/60 3xl:pb-[8px]">{data.description}</p>
          </Reveal>
        </div>
        <hr className="mt-[22px] border-[#1C1C1C4D]" />
        <Reveal index={2}>
          <p className="mt-60 max-w-[1160px] font-museo-sans-300 text-24 leading-[1.3] tracking-[0.36px] text-[#1C1C1C99]">{data.intro}</p>
        </Reveal>
      </div>

      <Reveal index={3} className="mt-60">
        <div className="flex w-max animate-marquee [animation-duration:80s] will-change-transform calm:animate-none">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
              {run.map((image, i) => (
                <li key={`${image.src}-${i}`} className={`shrink-0 pr-30 min-[1900px]:pr-[28px] ${i % 2 === 1 ? "pt-50 min-[1900px]:pt-[54px]" : "pb-50 min-[1900px]:pb-[54px]"}`}>
                  <div className="relative aspect-[413/441] w-[clamp(220px,21.75vw,413px)] overflow-hidden rounded-[20px]">
                    <Image src={image.src} alt={copy === 0 && i < data.images.length ? image.alt : ""} fill sizes="(min-width: 1900px) 413px, 22vw" className="object-cover" />
                  </div>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </Reveal>
    </section>
  );
};

export default Network;
