import PageHero from "@/app/components/common/PageHero";
import Care from "./sections/Care";
import { careData, heroData } from "./data";

const Index = () => {
  return (
    <>
      <PageHero {...heroData} titleClassName="max-w-[15em] text-60" />
      <Care data={careData} />
    </>
  );
};

export default Index;
