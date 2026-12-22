import Chairman from "./sections/Chairman";
import TeamSection from "@/app/components/common/team/TeamSection";
import { chairmanData, governanceData } from "./data";

const Index = () => {
  return (
    <>
      <Chairman data={chairmanData} />
      <TeamSection data={governanceData} className="pt-140 pb-120 min-[1900px]:pb-[124px]" />
    </>
  );
};

export default Index;
