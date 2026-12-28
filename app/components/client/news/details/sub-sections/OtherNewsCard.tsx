import Image from "next/image";
import Link from "next/link";
import { isoDate } from "@/app/lib/isoDate";
import type { NewsItem } from "@/app/components/common/news/types";

const EASE = "duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] calm:transition-none";

const OtherNewsCard = ({ item }: { item: NewsItem }) => {
  return (
    <Link
      href={`/news/${item.slug}`}
      className="group block outline-none max-lg:h-full max-lg:overflow-hidden max-lg:rounded-[10px] max-lg:bg-[#F0F0F0] lg:border-b lg:border-[#00000033] lg:pb-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      <div className="relative aspect-366/298 overflow-hidden lg:rounded-[10px]">
        <Image
          src={item.image}
          alt=""
          fill
          sizes="(min-width: 1900px) 366px, (min-width: 1024px) 20vw, (min-width: 640px) 45vw, 83vw"
          className={`object-cover transition-[scale] group-hover:scale-105 group-focus-visible:scale-105 ${EASE}`}
        />
      </div>
      <div className="max-lg:px-20 max-lg:pt-20 max-lg:pb-30">
        <div className="flex items-center lg:mt-2.5 justify-between gap-20">
          <span className="font-museo-sans-700 text-19 leading-[1.52631579] tracking-[0.36px] uppercase text-secondary">{item.category}</span>
          <time dateTime={isoDate(item.date)} className="whitespace-nowrap font-museo-sans-700 text-16 leading-[1.8125] tracking-[0.36px] uppercase text-text-color/70">{item.date}</time>
        </div>
        <h3 className={`mt-[15px] font-museo-sans-300 text-24 leading-[1.3] text-text-color transition-colors group-hover:text-primary group-focus-visible:text-primary ${EASE}`}>
          {item.title}
        </h3>
      </div>
    </Link>
  );
};

export default OtherNewsCard;
