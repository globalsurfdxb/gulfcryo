import Image from "next/image";
import Link from "next/link";
import { isoDate } from "@/app/lib/isoDate";
import type { NewsItem } from "./types";

const EASE = "duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] calm:transition-none";
const ON = "group-hover:opacity-100 group-focus-visible:opacity-100";
const OFF = "group-hover:opacity-0 group-focus-visible:opacity-0";

const NewsCard = ({ slug, category, date, title, excerpt, image, as: Heading = "h3" }: NewsItem & { as?: "h2" | "h3" }) => {
  return (
    <Link
      href={`/news/${slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[10px] outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      <div className={`flex flex-1 flex-col bg-[#F0F0F0] px-30 pt-30 pb-[calc(var(--space-60)*56/60)] transition-colors group-hover:bg-primary group-focus-visible:bg-primary ${EASE}`}>
        <div className={`flex items-center justify-between gap-20 border-b border-[#1C1C1C33] pb-20 transition-colors group-hover:border-white/30 group-focus-visible:border-white/30 ${EASE}`}>
          <span className="font-museo-sans-700 text-19 leading-[1.4] md:leading-[1.52631579] tracking-[0.01895em] uppercase text-secondary">{category}</span>
          <time dateTime={isoDate(date)} className={`whitespace-nowrap font-museo-sans-700 text-16 leading-[1.8125] tracking-[0.0225em] uppercase text-text-color/70 transition-colors group-hover:text-white group-focus-visible:text-white ${EASE}`}>{date}</time>
        </div>
        <Heading className={`mt-40 font-museo-sans-300 text-24 leading-[1.3] text-text-color transition-colors group-hover:text-white group-focus-visible:text-white ${EASE}`}>{title}</Heading>
        <p
          className={`mt-2.5 text-description text-text-color/60 transition-colors group-hover:text-white group-focus-visible:text-white ${EASE}`}
          dangerouslySetInnerHTML={{ __html: excerpt }}
        />
      </div>

      <div className="relative aspect-517/434 overflow-hidden">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 1900px) 517px, (min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw"
          className={`object-cover transition-[scale] group-hover:scale-105 group-focus-visible:scale-105 ${EASE}`}
        />
        <span aria-hidden="true" className={`absolute inset-0 bg-[linear-gradient(310.84deg,rgba(0,0,0,0.7)_9.75%,rgba(0,0,0,0)_100%)] transition-opacity ${OFF} ${EASE}`} />
        <span aria-hidden="true" className={`absolute inset-0 bg-[linear-gradient(144.7deg,rgba(0,0,0,0)_50.09%,rgba(0,0,0,0.8)_89.56%)] opacity-0 transition-opacity ${ON} ${EASE}`} />
        <span
          aria-hidden="true"
          className={`absolute right-30 bottom-40 flex items-center gap-20 font-museo-sans-300 text-18 uppercase text-white opacity-0 transition-[opacity,translate] translate-y-2 group-hover:translate-y-0 group-focus-visible:translate-y-0 ${ON} ${EASE}`}
        >
          Read more
          <Image src="/assets/icons/btn-arrow-right-primary.svg" alt="" width={24} height={24} className={`size-6 -translate-x-2 brightness-0 invert transition-[translate] delay-100 group-hover:translate-x-0 group-focus-visible:translate-x-0 calm:translate-x-0 ${EASE}`} />
        </span>
      </div>
    </Link>
  );
};

export default NewsCard;
