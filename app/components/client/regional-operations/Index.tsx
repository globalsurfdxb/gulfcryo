import PageHero from "@/app/components/common/PageHero";
import Intro from "./sections/Intro";
import Presence from "./sections/Presence";
import Plants from "./sections/Plants";
import { heroData, introData, presenceData, plantsData } from "./data";

const Index = () => {
  return (
    <>
      <PageHero {...heroData} />
      <Intro data={introData} />
      <Presence data={presenceData} />
      <Plants data={plantsData} />
    </>
  );
};

export default Index;
