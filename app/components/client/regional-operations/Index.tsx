import PageHero from "@/app/components/common/PageHero";
import { heroData } from "./data";

const Index = () => {
  return (
    <>
      <PageHero {...heroData} />
    </>
  );
};

export default Index;
