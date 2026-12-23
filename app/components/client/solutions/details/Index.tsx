import Expertise from "./sections/Expertise";
import Products from "./sections/Products";
import Applications from "./sections/Applications";
import type { Solution } from "./types";

const Index = ({ solution }: { solution: Solution }) => {
  return (
    <>
      <Expertise data={solution.expertise} />
      <Products data={solution.products} />
      <Applications data={solution.applications} />
    </>
  );
};

export default Index;
