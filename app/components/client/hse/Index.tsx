import PageHero from "@/app/components/common/PageHero";
import Care from "./sections/Care";
import Commitment from "./sections/Commitment";
import Policies from "./sections/Policies";
import Quality from "./sections/Quality";
import { careData, commitmentData, heroData, policiesData, qualityData } from "./data";

const Index = () => {
  return (
    <>
      <PageHero {...heroData} titleClassName="max-w-[15em] text-60" />
      <Care data={careData} />
      <Commitment data={commitmentData} />
      <Policies data={policiesData} />
      <Quality data={qualityData} />
    </>
  );
};

export default Index;
