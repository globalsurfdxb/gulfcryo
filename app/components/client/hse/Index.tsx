import PageHero from "@/app/components/common/PageHero";
import Care from "./sections/Care";
import QuoteBand from "@/app/components/common/QuoteBand";
import Policies from "./sections/Policies";
import Quality from "./sections/Quality";
import Certifications from "./sections/Certifications";
import Reports from "./sections/Reports";
import Excellence from "./sections/Excellence";
import { careData, commitmentData, heroData, policiesData, qualityData, certificationsData, reportsData, excellenceData } from "./data";

const Index = () => {
  return (
    <>
      <PageHero {...heroData} titleClassName="max-w-[15em] text-60" />
      <Care data={careData} />
      <QuoteBand quote={commitmentData.quote} />
      <Policies data={policiesData} />
      <Quality data={qualityData} />
      <Certifications data={certificationsData} />
      <Reports data={reportsData} />
      <Excellence data={excellenceData} />
    </>
  );
};

export default Index;
