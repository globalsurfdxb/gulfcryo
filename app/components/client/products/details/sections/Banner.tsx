"use client";

import { motion } from "motion/react";
import SectionTitle from "@/app/components/common/SectionTitle";
import ScrollZoomImage from "@/app/components/common/ScrollZoomImage";
import styles from "@/app/components/common/Drift.module.css";
import BannerLinks from "./BannerLinks";
import type { BannerData } from "../types";

const PHOTO = { duration: 2.4, ease: [0.16, 1, 0.3, 1], opacity: { duration: 1.1, ease: "easeOut" } } as const;
const SHADE = { duration: 1.6, ease: [0.65, 0, 0.35, 1], delay: 0.2 } as const;

const Banner = ({ data }: { data: BannerData }) => {
  return (
    <section className="pt-(--header-h)">
      <div className="relative isolate flex aspect-[1920/728] min-h-[420px] w-full items-end overflow-hidden bg-text-color text-white">
        <motion.div initial={{ opacity: 0, scale: 1.3 }} animate={{ opacity: 1, scale: 1 }} transition={PHOTO} className="absolute inset-0 -z-3 origin-bottom">
          <div className={`${styles.drift} absolute inset-0`}>
            <ScrollZoomImage preload src={data.image} alt={data.imageAlt} sizes="100vw" />
          </div>
        </motion.div>
        <motion.div aria-hidden="true" initial={{ opacity: 0.45 }} animate={{ opacity: 1 }} transition={SHADE} className="absolute inset-0 -z-2 bg-[#1C1C1CCC]" />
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
