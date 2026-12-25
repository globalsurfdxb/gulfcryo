import PageHero from "@/app/components/common/PageHero";
import Intro from "./sections/Intro";
import { heroData, introData } from "./data";

const Index = () => {
  return (
    <>
      <PageHero {...heroData} />
      <Intro data={introData} />
    </>
  );
};

export default Index;
