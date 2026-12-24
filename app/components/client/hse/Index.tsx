import PageHero from "@/app/components/common/PageHero";
import { heroData } from "./data";

const Index = () => {
  return (
    <>
      <PageHero {...heroData} titleClassName="max-w-[15em] text-60" />
    </>
  );
};

export default Index;
