import CoreValues from "./sections/CoreValues";
import Together from "./sections/Together";
import Stories from "./sections/Stories";
import { coreValuesData, storiesData, togetherData } from "./data";

const Index = () => {
  return (
    <>
      <CoreValues data={coreValuesData} />
      <Together data={togetherData} />
      <Stories data={storiesData} />
    </>
  );
};

export default Index;
