import { energyData } from "../data";
import SectionTitle from "@/app/components/common/SectionTitle";
import CommonButton from "@/app/components/common/CommonButton";
import BeforeAfter from "../sub-sections/BeforeAfter";

type Props = {
  data: typeof energyData;
};

const Energy = ({ data }: Props) => {
  return (
    <section className="py-140">
      <div className="container">
        <div className="flex flex-col gap-30 lg:flex-row lg:items-start lg:justify-between lg:gap-50">
          <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} />
          <p className="text-description text-text-color/60 lg:max-w-[54ch] lg:mt-[6px]">{data.description}</p>
        </div>

        <BeforeAfter before={data.before} after={data.after} className="mt-50" />

        <div className="mt-50 flex flex-wrap gap-2.5">
          {data.buttons.map((button) => (
            <CommonButton key={button.label} label={button.label} href={button.href} variant="outline-dark" />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Energy;
