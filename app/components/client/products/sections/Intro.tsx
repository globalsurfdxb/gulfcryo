import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import ClipReveal from "@/app/components/common/ClipReveal";
import ScrollZoomImage from "@/app/components/common/ScrollZoomImage";
import CountUp from "@/app/components/common/CountUp";
import type { IntroData } from "../types";

const Intro = ({ data }: { data: IntroData }) => {
  return (
    <section className="overflow-x-clip pt-page pb-140">
      <div className="container [container-type:inline-size]">
        <div className="grid items-center gap-50 [--gap:100px] [--visual:min(714px,37.19vw)] lg:grid-cols-[calc(var(--visual)+var(--gap)-(100vw-100cqw)/2)_minmax(0,1fr)] lg:gap-0 min-[1900px]:[--gap:105px]">
          <div className="relative lg:aspect-auto lg:h-(--visual)">
            <ClipReveal round="0px 10px 10px 0px" className="relative aspect-5/4 max-h-[500px] w-full overflow-hidden rounded-[10px] lg:max-h-none lg:absolute lg:inset-y-0 lg:left-[calc(-1*(100vw-100cqw)/2)] lg:w-(--visual) lg:rounded-l-none">
              <ScrollZoomImage preload src={data.image} alt={data.imageAlt} amount={0.12} sizes="(min-width: 1024px) 714px, 100vw" />
            </ClipReveal>
          </div>

          <div>
            <SectionTitle as="h1" titleOne={data.titleOne} titleTwo={data.titleTwo} />
            <Reveal index={1}>
              <p className="mt-30 text-description text-text-color/60 max-w-[98%]">{data.description}</p>
            </Reveal>
            <dl className="mt-50 flex flex-wrap gap-x-130 gap-y-40">
              {data.stats.map((stat, i) => (
                <Reveal key={stat.label} index={i + 2} className="flex flex-col-reverse">
                  <dt className="mt-[10px] text-subtitle text-text-color">{stat.label}</dt>
                  <dd className="font-museo-sans-300 text-90 leading-none text-primary">
                    <CountUp value={stat.value} suffix={stat.suffix} />
                    <span className="sr-only">
                      {stat.value}
                      {stat.suffix}
                    </span>
                  </dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Intro;
