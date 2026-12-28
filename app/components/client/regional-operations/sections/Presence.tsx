import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import CountUp from "@/app/components/common/CountUp";
import PresenceMap from "../sub-sections/PresenceMap";
import type { PresenceData } from "../types";

const Presence = ({ data }: { data: PresenceData }) => (
  <section className="relative isolate overflow-hidden bg-[linear-gradient(90deg,#365888_0%,#173250_100%)] py-140">
    <PresenceMap src={data.map} />
    <div className="container">
      <SectionTitle light titleOne={data.titleOne} titleTwo={data.titleTwo} />
      <Reveal index={1}>
        <p className="mt-30 max-w-[705px] text-description text-white/60">{data.description}</p>
      </Reveal>
      <dl className="mt-50 lg:mt-100 flex flex-col gap-40 sm:flex-row sm:justify-between sm:gap-30">
        {data.stats.map((stat, i) => (
          <Reveal key={stat.label} index={i + 2} className="flex flex-col-reverse">
            <dt className="mt-1 lg:mt-20 text-subtitle text-white">{stat.label}</dt>
            <dd className="font-museo-sans-300 text-90 leading-[1.2] text-white">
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
  </section>
);

export default Presence;
