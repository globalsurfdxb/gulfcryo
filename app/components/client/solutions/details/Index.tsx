import Expertise from "./sections/Expertise";
import Products from "./sections/Products";
import Applications from "./sections/Applications";
import Services from "./sections/Services";
import Brochure from "./sections/Brochure";
import type { Solution } from "./types";

const Index = ({ solution }: { solution: Solution }) => {
  return (
    <>
      <Expertise data={solution.expertise} />
      <Products data={solution.products} />
      <Applications data={solution.applications} />
      <Services data={solution.services} />
      <Brochure data={solution.brochure} />
    </>
  );
};

export default Index;
