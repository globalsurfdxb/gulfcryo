import { legacyData } from "../data";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import ClipReveal from "@/app/components/common/ClipReveal";
import ScrollZoomImage from "@/app/components/common/ScrollZoomImage";
import LegacyStat from "../sub-sections/LegacyStat";

type Props = {
  data: typeof legacyData;
};

const Legacy = ({ data }: Props) => {
  return (
    <section className="pt-page">
      <div className="container">
        <div className="grid md:mr-[calc(50%-50vw)] md:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)] md:gap-x-60 lg:gap-x-140 3xl::gap-x-200">
          <div className="md:max-xl:col-span-2 md:max-xl:mr-[calc(100vw-100%)]">
            <SectionTitle as="h1" titleOne={data.titleOne} titleTwo={data.titleTwo} />
            <Reveal index={1}>
              <p className="mt-30 lg:mt-50 max-w-[64ch] md:max-xl:max-w-none text-description text-text-color/60">{data.description}</p>
            </Reveal>
          </div>

          <ul className="mt-50 lg:mt-80">
            {data.stats.map((stat, i) => (
              <LegacyStat key={stat.title} stat={stat} index={i} />
            ))}
          </ul>

          <div className="relative mt-50 lg:mt-80 xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:mt-0 2xl:mt-[7px]">
            <ClipReveal to="left" round="10px 0px 0px 10px" delay={0.1} className="relative aspect-[4/3] overflow-hidden rounded-[10px] md:rounded-r-none md:ml-auto md:aspect-auto md:h-full lg:max-w-[795px]">
              <ScrollZoomImage preload src={data.image} alt={data.imageAlt} sizes="(min-width: 768px) 50vw, 100vw" className="max-md:[&_img]:object-top max-md:[&>div]:origin-top" />
            </ClipReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Legacy;
