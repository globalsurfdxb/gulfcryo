import Legacy from "./sections/Legacy";
import { legacyData } from "./data";

const Index = () => {
  return (
    <>
      <Legacy data={legacyData} />
    </>
  );
};

export default Index;
