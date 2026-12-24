import Banner from "./sections/Banner";
import Overview from "./sections/Overview";
import type { Product } from "./types";

const Index = ({ product }: { product: Product }) => {
  return (
    <>
      <Banner data={product.banner} />
      <Overview data={product.overview} />
    </>
  );
};

export default Index;
