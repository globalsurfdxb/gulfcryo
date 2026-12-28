import Reveal from "@/app/components/common/Reveal";
import CommonButton from "@/app/components/common/CommonButton";
import type { NewsItem } from "@/app/components/common/news/types";
import OtherNewsCard from "../sub-sections/OtherNewsCard";
import OtherNewsSlider from "../sub-sections/OtherNewsSlider";

type Props = {
  items: NewsItem[];
};

const OtherNews = ({ items }: Props) => {
  return (
    <aside className="min-w-0 border-t border-[#0000004D] pt-50 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-60">
      <div className="flex items-center justify-between gap-20">
        <Reveal>
          <h2 className="text-subtitle uppercase text-black">Other News</h2>
        </Reveal>
        <Reveal index={1} className="shrink-0 lg:hidden">
          <CommonButton label="View All" href="/news" variant="outline-dark" />
        </Reveal>
      </div>

      <OtherNewsSlider items={items} className="mt-40 lg:hidden" />

      <ul className="mt-40 hidden gap-y-40 lg:grid">
        {items.map((item, i) => (
          <li key={item.slug}>
            <Reveal index={i + 1}>
              <OtherNewsCard item={item} />
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal index={items.length + 1} className="mt-60 max-lg:hidden">
        <CommonButton label="View All" href="/news" variant="outline-dark" />
      </Reveal>
    </aside>
  );
};

export default OtherNews;
