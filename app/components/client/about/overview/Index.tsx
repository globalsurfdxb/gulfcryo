import Legacy from "./sections/Legacy";
import KeyValue from "./sections/KeyValue";
import Purpose from "./sections/Purpose";
import Journey from "./sections/Journey";
import SinceYears from "./sections/SinceYears";
import { legacyData, keyValueData, purposeData, journeyData, sinceYearsData } from "./data";

const Index = () => {
  return (
    <>
      <Legacy data={legacyData} />
      <KeyValue data={keyValueData} />
      <Purpose data={purposeData} />
      <Journey data={journeyData} />
      <SinceYears data={sinceYearsData} />
    </>
  );
};

export default Index;
