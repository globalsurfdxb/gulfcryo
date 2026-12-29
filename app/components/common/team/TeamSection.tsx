import SectionHeader from "@/app/components/common/SectionHeader";
import Reveal from "@/app/components/common/Reveal";
import TeamSlider from "./TeamSlider";
import TeamGrid from "./TeamGrid";
import type { TeamData } from "./types";

type Props = {
  id?: string;
  data: TeamData;
  layout?: "slider" | "grid";
  className?: string;
};

const TeamSection = ({ id, data, layout = "slider", className = "py-140" }: Props) => {
  return (
    <section id={id} className={`overflow-x-clip ${className}`}>
      <div className="container">
        <SectionHeader titleOne={data.titleOne} titleTwo={data.titleTwo} description={data.description} />

        {data.groups.map((group, i) => (
          <div key={group.title} className={i === 0 ? "mt-30 lg:mt-70" : "mt-70"}>
            <Reveal>
              <h3 className="text-subtitle uppercase text-text-color">{group.title}</h3>
            </Reveal>
            <TeamSlider members={group.members} className={layout === "grid" ? "xl:hidden" : ""} />
            {layout === "grid" && <TeamGrid members={group.members} />}
          </div>
        ))}
      </div>
    </section>
  );
};

export default TeamSection;
