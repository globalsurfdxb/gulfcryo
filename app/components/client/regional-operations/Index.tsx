import PageHero from "@/app/components/common/PageHero";
import Intro from "./sections/Intro";
import Presence from "./sections/Presence";
import Plants from "./sections/Plants";
import Stats from "./sections/Stats";
import Network from "./sections/Network";
import { heroData, introData, presenceData, plantsData, statsData, networkData } from "./data";

const Index = () => {
  return (
    <>
      <PageHero {...heroData} />
      <Intro data={introData} />
      <Presence data={presenceData} />
      <Plants data={plantsData} />
      <Stats data={statsData} />
      <Network data={networkData} />
    </>
  );
};

export default Index;
