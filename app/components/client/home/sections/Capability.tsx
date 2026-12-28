import { capabilityData } from "../data";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import RegionStage from "../sub-sections/RegionStage";

type Props = {
  data: typeof capabilityData;
};

const Capability = ({ data }: Props) => {
  return (
    <section className="pt-140">
      <div className="container">
        <div className="flex flex-col gap-30 border-b border-border-color pb-30 lg:pb-60 min-[1900px]:pb-16.25 lg:flex-row lg:items-start lg:justify-between lg:gap-50">
          <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} />
          <Reveal index={1}>
            <p className="text-description text-text-color/60 lg:max-w-[50ch]">{data.description}</p>
          </Reveal>
        </div>
      </div>

      {/* pinned map stage */}
      <RegionStage data={data.network} />

      {/* closing rule, container width */}
      <div className="container">
        <div className="border-t border-border-color" />
      </div>
    </section>
  );
};

export default Capability;
