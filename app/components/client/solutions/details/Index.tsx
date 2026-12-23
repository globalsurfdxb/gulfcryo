import Expertise from "./sections/Expertise";
import type { Solution } from "./types";

const Index = ({ solution }: { solution: Solution }) => {
  return (
    <>
      <Expertise data={solution.expertise} />
    </>
  );
};

export default Index;
