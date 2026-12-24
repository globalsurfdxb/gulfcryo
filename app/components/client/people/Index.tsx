import CoreValues from "./sections/CoreValues";
import Together from "./sections/Together";
import { coreValuesData, togetherData } from "./data";

const Index = () => {
  return (
    <>
      <CoreValues data={coreValuesData} />
      <Together data={togetherData} />
    </>
  );
};

export default Index;
