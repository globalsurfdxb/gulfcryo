import Hero from "./sections/Hero";
import Vision from "./sections/Vision";
import { heroData, visionData } from "./data";

const Index = () => {
  return (
    <>
      <Hero data={heroData} />
      <Vision data={visionData} />
    </>
  );
};

export default Index;
