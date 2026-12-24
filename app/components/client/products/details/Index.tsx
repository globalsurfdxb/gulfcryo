import Banner from "./sections/Banner";
import Overview from "./sections/Overview";
import Specifications from "./sections/Specifications";
import Applications from "./sections/Applications";
import WhyChoose from "./sections/WhyChoose";
import Downloads from "./sections/Downloads";
import type { Product } from "./types";

const Index = ({ product }: { product: Product }) => {
  return (
    <>
      <Banner data={product.banner} />
      <Overview data={product.overview} />
      <Specifications data={product.specifications} />
      <Applications data={product.applications} />
      <WhyChoose data={product.whyChoose} />
      <Downloads data={product.downloads} />
    </>
  );
};

export default Index;
