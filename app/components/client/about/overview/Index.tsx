import Legacy from "./sections/Legacy";
import KeyValue from "./sections/KeyValue";
import Purpose from "./sections/Purpose";
import Journey from "./sections/Journey";
import SinceYears from "./sections/SinceYears";
import WhyUs from "./sections/WhyUs";
import readSvg from "@/app/components/common/readSvg";
import { legacyData, keyValueData, purposeData, journeyData, sinceYearsData, whyUsData } from "./data";

const Index = () => {
  return (
    <>
      <Legacy data={legacyData} />
      <KeyValue data={keyValueData} />
      <Purpose data={purposeData} />
      <Journey data={journeyData} />
      <SinceYears data={sinceYearsData} />
      <WhyUs data={whyUsData} icons={whyUsData.items.map((item) => readSvg(item.icon))} />
    </>
  );
};

export default Index;
