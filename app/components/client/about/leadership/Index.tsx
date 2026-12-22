import Chairman from "./sections/Chairman";
import TeamSection from "@/app/components/common/team/TeamSection";
import Marquee from "@/app/components/common/Marquee";
import { chairmanData, governanceData, marqueeData } from "./data";

const Index = () => {
  return (
    <>
      <Chairman data={chairmanData} />
      <TeamSection data={governanceData} className="pt-140 pb-120 min-[1900px]:pb-[124px]" />
      <Marquee words={marqueeData} />
    </>
  );
};

export default Index;
