import PageHero from "@/app/components/common/PageHero";
import Intro from "./sections/Intro";
import Presence from "./sections/Presence";
import Plants from "./sections/Plants";
import Stats from "./sections/Stats";
import Network from "./sections/Network";
import QuoteBand from "@/app/components/common/QuoteBand";
import { heroData, introData, presenceData, plantsData, statsData, networkData, quoteData } from "./data";

const Index = () => {
  return (
    <>
      <PageHero {...heroData} />
      <Intro data={introData} />
      <Presence data={presenceData} />
      <Plants data={plantsData} />
      <Stats data={statsData} />
      <Network data={networkData} />
      <QuoteBand quote={quoteData.quote} fullWidth />
    </>
  );
};

export default Index;
