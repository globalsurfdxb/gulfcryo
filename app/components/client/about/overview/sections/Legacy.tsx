import { legacyData } from "../data";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import ScrollZoomImage from "@/app/components/common/ScrollZoomImage";
import LegacyStat from "../sub-sections/LegacyStat";

type Props = {
  data: typeof legacyData;
};

const Legacy = ({ data }: Props) => {
  return (
    <section className="pt-page">
      <div className="container">
        <div className="grid gap-60 lg:mr-[calc(50%-50vw)] lg:grid-cols-[minmax(0,0.95fr)_1fr] lg:gap-x-140 3xl::gap-x-200">
          <div>
            <SectionTitle as="h1" titleOne={data.titleOne} titleTwo={data.titleTwo} />
            <Reveal index={1}>
              <p className="mt-50 text-description text-text-color/60">{data.description}</p>
            </Reveal>
            <ul className="mt-90">
              {data.stats.map((stat, i) => (
                <LegacyStat key={stat.title} stat={stat} index={i} />
              ))}
            </ul>
          </div>

          <Reveal index={2} className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-l-[10px] md:aspect-video lg:ml-auto lg:aspect-auto lg:h-full lg:max-w-[795px]">
              <ScrollZoomImage preload src={data.image} alt={data.imageAlt} sizes="(min-width: 1024px) 50vw, 100vw" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Legacy;
