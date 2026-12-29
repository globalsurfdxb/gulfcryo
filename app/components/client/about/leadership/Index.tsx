import Chairman from "./sections/Chairman";
import TeamSection from "@/app/components/common/team/TeamSection";
import Marquee from "@/app/components/common/Marquee";
import { chairmanData, governanceData, marqueeData, executiveData } from "./data";

const Index = () => {
  return (
    <>
      <Chairman data={chairmanData} />
      <TeamSection id="governance" data={governanceData} className="pt-140 pb-120 min-[1900px]:pb-[124px]" />
      <Marquee words={marqueeData} />
      <TeamSection data={executiveData} layout="grid" className="py-140" />
    </>
  );
};

export default Index;
