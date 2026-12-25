import Intro from "./sections/Intro";
import Gases from "./sections/Gases";
import { gasesData, introData } from "./data";

const Index = () => {
  return (
    <>
      <Intro data={introData} />
      <Gases data={gasesData} />
    </>
  );
};

export default Index;
