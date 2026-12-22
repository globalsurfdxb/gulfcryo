import Legacy from "./sections/Legacy";
import KeyValue from "./sections/KeyValue";
import Purpose from "./sections/Purpose";
import Journey from "./sections/Journey";
import { legacyData, keyValueData, purposeData, journeyData } from "./data";

const Index = () => {
  return (
    <>
      <Legacy data={legacyData} />
      <KeyValue data={keyValueData} />
      <Purpose data={purposeData} />
      <Journey data={journeyData} />
    </>
  );
};

export default Index;
