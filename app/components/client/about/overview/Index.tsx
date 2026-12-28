import Legacy from "./sections/Legacy";
import KeyValue from "./sections/KeyValue";
import Purpose from "./sections/Purpose";
import Journey from "./sections/Journey";
import SinceYears from "./sections/SinceYears";
import WhyUs from "./sections/WhyUs";
import SlideOver from "@/app/components/common/SlideOver";
import { legacyData, keyValueData, purposeData, journeyData, sinceYearsData, whyUsData } from "./data";

const Index = () => {
  return (
    <>
      <Legacy data={legacyData} />
      <KeyValue data={keyValueData} />
      <SlideOver
        before={
          <>
            <Purpose data={purposeData} />
            <Journey data={journeyData} />
          </>
        }
      >
        <SinceYears data={sinceYearsData} />
      </SlideOver>
      <WhyUs data={whyUsData} />
    </>
  );
};

export default Index;
