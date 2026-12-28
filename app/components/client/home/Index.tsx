import Hero from "./sections/Hero";
import Capability from "./sections/Capability";
import Delivery from "./sections/Delivery";
import Stats from "./sections/Stats";
import Sectors from "./sections/Sectors";
import Energy from "./sections/Energy";
import Atc from "./sections/Atc";
import Cta from "./sections/Cta";
import SlideOver from "@/app/components/common/SlideOver";
import { heroData, capabilityData, deliveryData, statsData, sectorsData, energyData, atcData, ctaData } from "./data";

const Index = () => {
  return (
    <>
      <Hero data={heroData} />
      <Capability data={capabilityData} />
      <SlideOver
        before={
          <>
            <Delivery data={deliveryData} />
            <Stats data={statsData} />
          </>
        }
      >
        <Sectors data={sectorsData} />
      </SlideOver>
      <Energy data={energyData} />
      <Atc data={atcData} />
      <Cta data={ctaData} />
    </>
  );
};

export default Index;
