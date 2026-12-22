import Legacy from "./sections/Legacy";
import KeyValue from "./sections/KeyValue";
import Purpose from "./sections/Purpose";
import { legacyData, keyValueData, purposeData } from "./data";

const Index = () => {
  return (
    <>
      <Legacy data={legacyData} />
      <KeyValue data={keyValueData} />
      <Purpose data={purposeData} />
    </>
  );
};

export default Index;
