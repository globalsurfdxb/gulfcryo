import Banner from "./sections/Banner";
import Overview from "./sections/Overview";
import Specifications from "./sections/Specifications";
import type { Product } from "./types";

const Index = ({ product }: { product: Product }) => {
  return (
    <>
      <Banner data={product.banner} />
      <Overview data={product.overview} />
      <Specifications data={product.specifications} />
    </>
  );
};

export default Index;
