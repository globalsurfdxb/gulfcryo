import NewsSection from "@/app/components/common/news/NewsSection";
import { newsData } from "./data";

const Index = () => {
  return <NewsSection data={newsData} as="h1" className="pt-page pb-140" />;
};

export default Index;
