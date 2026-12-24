import Banner from "./sections/Banner";
import type { Product } from "./types";

const Index = ({ product }: { product: Product }) => {
  return (
    <>
      <Banner data={product.banner} />
    </>
  );
};

export default Index;
