import Hero from "./sections/Hero";
import Vision from "./sections/Vision";
import FocusAreas from "./sections/FocusAreas";
import { focusAreasData, heroData, visionData } from "./data";

const Index = () => {
  return (
    <>
      <Hero data={heroData} />
      <Vision data={visionData} />
      <FocusAreas data={focusAreasData} />
    </>
  );
};

export default Index;
