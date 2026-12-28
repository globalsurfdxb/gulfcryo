import { atcData } from "../data";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import ClipReveal from "@/app/components/common/ClipReveal";
import CommonButton from "@/app/components/common/CommonButton";
import AtcMedia from "../sub-sections/AtcMedia";

type Props = {
  data: typeof atcData;
};

const Atc = ({ data }: Props) => {
  return (
    <section className="bg-cream-background py-130">
      <div className="container grid items-center lg:grid-cols-[minmax(0,1fr)_51.06%] min-[1900px]:grid-cols-[minmax(0,1fr)_817px] gap-50 lg:gap-80">
        <div>
          <SectionTitle titleOne={data.titleOne} titleTwo={data.titleTwo} />
          <Reveal index={1}>
            <p className="mt-30 lg:mt-50 max-w-[556px] text-description text-text-color/60">
              {data.description}
            </p>
          </Reveal>
          <Reveal index={2}>
            <div className="mt-30 lg:mt-50 flex flex-wrap gap-2.5">
              {data.buttons.map((button) => (
                <CommonButton
                  key={button.label}
                  label={button.label}
                  href={button.href}
                  variant="outline-dark"
                />
              ))}
            </div>
          </Reveal>
        </div>

        <ClipReveal to="left" className="relative aspect-817/604 w-full max-lg:max-h-[350px] lg:min-h-[470px]">
          <AtcMedia steps={data.steps} />
        </ClipReveal>
      </div>
    </section>
  );
};

export default Atc;
