import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import CommonButton from "@/app/components/common/CommonButton";
import type { IntroData } from "../types";

const Intro = ({ data }: { data: IntroData }) => (
  <section className="pt-50 pb-140 lg:pt-140">
    <div className="container">
      <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} />
      <Reveal index={1}>
        <p className="mt-30 max-w-[1400px] text-description text-text-color/60">{data.description}</p>
      </Reveal>
      <Reveal index={2} className="mt-30 lg:mt-50">
        <CommonButton label={data.button.label} href={data.button.href} variant="outline-dark" />
      </Reveal>
    </div>
  </section>
);

export default Intro;
