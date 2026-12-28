import Image from "next/image";
import Link from "next/link";
import Reveal from "@/app/components/common/Reveal";
import { isoDate } from "@/app/lib/isoDate";
import CommonButton from "@/app/components/common/CommonButton";
import type { NewsItem } from "@/app/components/common/news/types";

const EASE = "duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] calm:transition-none";

type Props = {
  items: NewsItem[];
};

const OtherNews = ({ items }: Props) => {
  return (
    <aside className="border-t border-[#0000004D] pt-80 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-60">
      <Reveal>
        <h2 className="text-subtitle uppercase text-black">Other News</h2>
      </Reveal>

      <ul className="mt-40 grid gap-x-6 gap-y-40 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-1">
        {items.map((item, i) => (
          <li key={item.slug}>
            <Reveal index={i + 1}>
              <Link
                href={`/news/${item.slug}`}
                className="group block border-b border-[#00000033] pb-6 outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <div className="relative aspect-366/298 overflow-hidden rounded-[10px]">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(min-width: 1900px) 366px, (min-width: 1024px) 20vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className={`object-cover transition-[scale] group-hover:scale-105 group-focus-visible:scale-105 ${EASE}`}
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-20">
                  <span className="font-museo-sans-700 text-19 leading-[1.52631579] tracking-[0.36px] uppercase text-secondary">{item.category}</span>
                  <time dateTime={isoDate(item.date)} className="whitespace-nowrap font-museo-sans-700 text-16 leading-[1.8125] tracking-[0.36px] uppercase text-text-color/70">{item.date}</time>
                </div>
                <h3 className={`mt-[15px] font-museo-sans-300 text-24 leading-[1.3] text-text-color transition-colors group-hover:text-primary group-focus-visible:text-primary ${EASE}`}>
                  {item.title}
                </h3>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal index={items.length + 1} className="mt-60">
        <CommonButton label="View All" href="/news" variant="outline-dark" />
      </Reveal>
    </aside>
  );
};

export default OtherNews;
