import PageHero from "@/app/components/common/PageHero";
import Vision from "./sections/Vision";
import FocusAreas from "./sections/FocusAreas";
import Impact from "./sections/Impact";
import Compliance from "./sections/Compliance";
import { complianceData, focusAreasData, heroData, impactData, visionData } from "./data";

const Index = () => {
  return (
    <>
      <PageHero {...heroData} />
      <Vision data={visionData} />
      <FocusAreas data={focusAreasData} />
      <Impact data={impactData} />
      <Compliance data={complianceData} />
    </>
  );
};

export default Index;
