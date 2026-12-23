export type NewsItem = {
  slug: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
};

export type NewsData = {
  titleOne: string;
  titleTwo?: string;
  description?: string;
  items: NewsItem[];
};

export type NewsDetail = NewsItem & {
  banner: string;
  content: string;
};
