import Image from "next/image";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import { isoDate } from "@/app/lib/isoDate";
import ShareArticle from "./ShareArticle";
import OtherNews from "./OtherNews";
import type { NewsDetail, NewsItem } from "@/app/components/common/news/types";

type Props = {
  news: NewsDetail;
  others: NewsItem[];
};

const Article = ({ news, others }: Props) => {
  return (
    <section className="overflow-x-clip pt-page pb-140">
      <div className="container">
        <div className="flex flex-col gap-30 border-b border-[#1C1C1C4D] pb-30 md:flex-row md:items-end md:justify-between md:gap-60">
          <SectionTitle as="h1" titleOne={news.title} />
          <Reveal index={1} className="shrink-0">
            <time dateTime={isoDate(news.date)} className="block whitespace-nowrap font-museo-sans-700 text-24 leading-[1.3] tracking-[0.36px] uppercase text-text-color/70">{news.date}</time>
          </Reveal>
        </div>

        <div className="mt-50 lg:mt-80 grid gap-y-50 lg:grid-cols-[minmax(0,1174fr)_minmax(0,427fr)] min-[1900px]:grid-cols-[1174px_minmax(0,1fr)]">
          <article className="lg:pr-60">
            <Reveal>
              <div className="relative aspect-1114/594 overflow-hidden rounded-[10px]">
                <Image
                  src={news.banner}
                  alt={news.title}
                  fill
                  preload
                  sizes="(min-width: 1900px) 1114px, (min-width: 1024px) 70vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <Reveal index={1}>
              <div className="mt-50 lg:mt-40 text-description text-text-color/60" dangerouslySetInnerHTML={{ __html: news.content }} />
            </Reveal>

            <Reveal index={2} className="mt-50 lg:mt-80">
              <ShareArticle title={news.title} />
            </Reveal>
          </article>

          <OtherNews items={others} />
        </div>
      </div>
    </section>
  );
};

export default Article;
