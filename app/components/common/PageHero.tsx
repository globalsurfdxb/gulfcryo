"use client";

import { motion } from "motion/react";
import SectionTitle from "@/app/components/common/SectionTitle";
import ScrollZoomImage from "@/app/components/common/ScrollZoomImage";

const WIPE = { duration: 1.2, ease: [0.65, 0, 0.175, 1] } as const;
const SETTLE = { duration: 1.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 } as const;

type Props = {
  titleOne: string;
  titleTwo?: string;
  image: string;
  imageAlt: string;
  titleClassName?: string;
};

const PageHero = ({ titleOne, titleTwo, image, imageAlt, titleClassName = "" }: Props) => {
  return (
    <section className="pt-page">
      <div className="container">
        <motion.div
          initial={{ clipPath: "inset(0% 0% 100% 0% round 20px)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0% round 20px)", transitionEnd: { clipPath: "none" } }}
          transition={WIPE}
          className="relative isolate flex aspect-[1600/653] min-h-[320px] w-full items-end overflow-hidden rounded-[20px] p-30 md:p-70"
        >
          <motion.div initial={{ scale: 1.25 }} animate={{ scale: 1 }} transition={SETTLE} className="absolute inset-0 -z-2 origin-bottom">
            <ScrollZoomImage preload src={image} alt={imageAlt} sizes="(min-width: 1900px) 1600px, 100vw" />
          </motion.div>
          <div aria-hidden="true" className="absolute inset-0 -z-1 bg-[linear-gradient(180deg,rgba(0,0,0,0)_23.2%,#000000_120.37%)]" />
          <SectionTitle as="h1" light titleOne={titleOne} titleTwo={titleTwo} className={titleClassName} />
        </motion.div>
      </div>
    </section>
  );
};

export default PageHero;
