import PageHero from "@/app/components/common/PageHero";
import Intro from "./sections/Intro";
import Presence from "./sections/Presence";
import { heroData, introData, presenceData } from "./data";

const Index = () => {
  return (
    <>
      <PageHero {...heroData} />
      <Intro data={introData} />
      <Presence data={presenceData} />
    </>
  );
};

export default Index;
