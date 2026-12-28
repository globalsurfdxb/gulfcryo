"use client";

import { useState } from "react";
import SectionHeader from "@/app/components/common/SectionHeader";
import Reveal from "@/app/components/common/Reveal";
import CommonButton from "@/app/components/common/CommonButton";
import NewsCard from "./NewsCard";
import type { NewsData } from "./types";

type Props = {
  data: NewsData;
  pageSize?: number;
  as?: "h1" | "h2";
  className?: string;
};

const NewsSection = ({ data, pageSize = 6, as, className = "py-140" }: Props) => {
  const [count, setCount] = useState(pageSize);

  return (
    <section className={className}>
      <div className="container">
        <SectionHeader titleOne={data.titleOne} titleTwo={data.titleTwo} description={data.description} as={as} lineColor="border-[#1C1C1C4D]" />

        <div className="mt-30 lg:mt-80 grid gap-x-6 gap-y-50 md:grid-cols-2 lg:grid-cols-3">
          {data.items.slice(0, count).map((item, i) => (
            <Reveal key={item.slug} index={i % 3} delay={(i % 3) * 0.04} y={40}>
              <NewsCard {...item} as={as === "h1" ? "h2" : "h3"} />
            </Reveal>
          ))}
        </div>

        {count < data.items.length && (
          <Reveal className="mt-50 lg:mt-80 flex justify-center">
            <CommonButton label="Load more" variant="outline-dark" direction="down" onClick={() => setCount((c) => c + pageSize)} />
          </Reveal>
        )}
      </div>
    </section>
  );
};

export default NewsSection;
