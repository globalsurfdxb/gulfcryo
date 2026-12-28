import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import NetworkStrip from "../sub-sections/NetworkStrip";
import type { NetworkData } from "../types";

const Network = ({ data }: { data: NetworkData }) => (
  <section className="overflow-x-clip pb-140">
    <div className="container">
      <div className="flex flex-col gap-30 lg:flex-row lg:items-end lg:justify-between lg:gap-50">
        <SectionTitle lightFirst titleOne={data.titleOne} titleTwo={data.titleTwo} />
        <Reveal index={1}>
          <p className="max-w-[510px] lg:max-xl:max-w-[420px] text-description text-text-color/60 3xl:pb-[8px]">{data.description}</p>
        </Reveal>
      </div>
      <hr className="mt-30 lg:mt-[22px] border-[#1C1C1C4D]" />
      <Reveal index={2}>
        <p className="mt-30 lg:mt-60 max-w-[1160px] font-museo-sans-300 text-24 leading-[1.3] tracking-[0.36px] text-[#1C1C1C99]">{data.intro}</p>
      </Reveal>
    </div>

    <NetworkStrip images={data.images} />
  </section>
);

export default Network;
