import Hero from "./sections/Hero";
import Vision from "./sections/Vision";
import FocusAreas from "./sections/FocusAreas";
import Impact from "./sections/Impact";
import { focusAreasData, heroData, impactData, visionData } from "./data";

const Index = () => {
  return (
    <>
      <Hero data={heroData} />
      <Vision data={visionData} />
      <FocusAreas data={focusAreasData} />
      <Impact data={impactData} />
    </>
  );
};

export default Index;
