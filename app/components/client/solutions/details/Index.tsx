import Expertise from "./sections/Expertise";
import Products from "./sections/Products";
import type { Solution } from "./types";

const Index = ({ solution }: { solution: Solution }) => {
  return (
    <>
      <Expertise data={solution.expertise} />
      <Products data={solution.products} />
    </>
  );
};

export default Index;
