import Article from "./sections/Article";
import type { NewsDetail, NewsItem } from "@/app/components/common/news/types";

type Props = {
  news: NewsDetail;
  others: NewsItem[];
};

const Index = ({ news, others }: Props) => {
  return <Article news={news} others={others} />;
};

export default Index;
