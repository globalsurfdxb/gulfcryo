import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/app/components/common/JsonLd";
import { pageMetadata } from "@/app/lib/seo";
import { isoDate } from "@/app/lib/isoDate";
import { articleSchema, breadcrumbSchema } from "@/app/lib/structuredData";
import Index from "@/app/components/client/news/details/Index";
import { getNewsDetail, getOtherNews, newsData } from "@/app/components/client/news/data";

type Props = {
  params: Promise<{ slug: string }>;
};

export const generateStaticParams = () => newsData.items.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const { slug } = await params;
  const news = getNewsDetail(slug);
  if (!news) return { title: "News | Gulf Cryo" };
  return pageMetadata({
    title: `${news.title} | Gulf Cryo`,
    description: news.excerpt,
    path: `/news/${slug}`,
    image: news.image,
    publishedTime: isoDate(news.date),
  });
};

const page = async ({ params }: Props) => {
  const { slug } = await params;
  const news = getNewsDetail(slug);
  if (!news) notFound();
  return (
    <>
      <JsonLd data={articleSchema(news)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "News", path: "/news" }, { name: news.title }])} />
      <Index news={news} others={getOtherNews(slug)} />
    </>
  );
};

export default page;
