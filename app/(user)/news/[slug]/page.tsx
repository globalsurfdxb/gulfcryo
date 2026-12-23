import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Index from "@/app/components/client/news/details/Index";
import { getNewsDetail, getOtherNews, newsData } from "@/app/components/client/news/data";

type Props = {
  params: Promise<{ slug: string }>;
};

export const generateStaticParams = () => newsData.items.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const { slug } = await params;
  const news = getNewsDetail(slug);
  return { title: news ? `${news.title} | Gulf Cryo` : "News | Gulf Cryo" };
};

const page = async ({ params }: Props) => {
  const { slug } = await params;
  const news = getNewsDetail(slug);
  if (!news) notFound();
  return <Index news={news} others={getOtherNews(slug)} />;
};

export default page;
