import CoreValues from "./sections/CoreValues";
import Together from "./sections/Together";
import Stories from "./sections/Stories";
import Family from "./sections/Family";
import { coreValuesData, familyData, storiesData, togetherData } from "./data";

const Index = () => {
  return (
    <>
      <CoreValues data={coreValuesData} />
      <Together data={togetherData} />
      <Stories data={storiesData} />
      <Family data={familyData} />
    </>
  );
};

export default Index;
