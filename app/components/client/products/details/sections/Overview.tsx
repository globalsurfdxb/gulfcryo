import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import RichText from "@/app/components/common/RichText";
import type { OverviewData } from "../types";

const Overview = ({ data }: { data: OverviewData }) => {
  return (
    <section className="py-140">
      <div className="container">
        <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} />
        <Reveal index={1}>
          <RichText html={data.content} className="mt-30 [&>*+*]:mt-30!" />
        </Reveal>
      </div>
    </section>
  );
};

export default Overview;
