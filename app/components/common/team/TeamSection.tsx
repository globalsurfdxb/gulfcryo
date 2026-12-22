import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import TeamSlider from "./TeamSlider";
import TeamGrid from "./TeamGrid";
import type { TeamData } from "./types";

type Props = {
  data: TeamData;
  layout?: "slider" | "grid";
  className?: string;
};

const TeamSection = ({ data, layout = "slider", className = "py-140" }: Props) => {
  return (
    <section className={`overflow-x-clip ${className}`}>
      <div className="container">
        <div className="grid gap-30 border-b border-[#1C1C1C1A] pb-30 lg:flex lg:items-start justify-between lg:gap-x-60">
          <SectionTitle
            lightFirst
            titleOne={data.titleOne}
            titleTwo={data.titleTwo}
            className="md:flex-row md:flex-wrap md:items-baseline md:gap-x-2"
          />
          {data.description && (
            <Reveal index={1}>
              <p className="text-description text-text-color/60 lg:pr-50 min-[1900px]:pr-[54px] max-w-[52ch]">{data.description}</p>
            </Reveal>
          )}
        </div>

        {data.groups.map((group) => (
          <div key={group.title} className="mt-70">
            <Reveal>
              <h3 className="text-subtitle uppercase text-text-color">{group.title}</h3>
            </Reveal>
            {layout === "grid" ? <TeamGrid members={group.members} /> : <TeamSlider members={group.members} />}
          </div>
        ))}
      </div>
    </section>
  );
};

export default TeamSection;
