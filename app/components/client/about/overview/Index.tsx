import Legacy from "./sections/Legacy";
import KeyValue from "./sections/KeyValue";
import { legacyData, keyValueData } from "./data";

const Index = () => {
  return (
    <>
      <Legacy data={legacyData} />
      <KeyValue data={keyValueData} />
    </>
  );
};

export default Index;
