import Link from "next/link";
import SectionTitle from "@/app/components/common/SectionTitle";
import Reveal from "@/app/components/common/Reveal";
import ScrollZoomImage from "@/app/components/common/ScrollZoomImage";
import type { BannerData } from "../types";

const Banner = ({ data }: { data: BannerData }) => {
  return (
    <section className="pt-(--header-h)">
      <div className="relative isolate flex aspect-[1920/728] min-h-[420px] w-full items-end overflow-hidden text-white">
        <div className="absolute inset-0 -z-3">
          <ScrollZoomImage preload src={data.image} alt={data.imageAlt} sizes="100vw" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-2 bg-[#1C1C1CCC]" />
        <div aria-hidden="true" className="absolute inset-0 -z-1 bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.6)_100%)]" />

        <div className="container pb-70 lg:pb-140 min-[1900px]:pb-[158px]">
          <SectionTitle as="h1" light titleOne={data.titleOne} titleTwo={data.titleTwo} />
          <Reveal index={1}>
            <hr className="mt-30 mb-50 border-white/60" />
            <ul className="flex flex-wrap gap-[5px]">
              {data.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="flex h-[44px] items-center rounded-full bg-[#FFFFFF1C] px-20 text-description-3 leading-none text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Banner;
