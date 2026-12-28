import SectionTitle from "@/app/components/common/SectionTitle";
import ScrollZoomImage from "@/app/components/common/ScrollZoomImage";
import styles from "@/app/components/common/Drift.module.css";
import BannerLinks from "./BannerLinks";
import type { BannerData } from "../types";

const Banner = ({ data }: { data: BannerData }) => {
  return (
    <section className="pt-(--header-h)">
      <div className="relative isolate flex aspect-[1920/728] min-h-[420px] w-full items-end overflow-hidden text-white">
        <div className={`${styles.drift} absolute inset-0 -z-3`}>
          <ScrollZoomImage preload src={data.image} alt={data.imageAlt} sizes="100vw" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-2 bg-[#1C1C1CCC]" />
        <div aria-hidden="true" className="absolute inset-0 -z-1 bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.6)_100%)]" />

        <div className="container pb-70 lg:pb-140 min-[1900px]:pb-[158px]">
          <SectionTitle as="h1" light titleOne={data.titleOne} titleTwo={data.titleTwo} />
          <BannerLinks links={data.links} />
        </div>
      </div>
    </section>
  );
};

export default Banner;
