import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import Index from "@/app/components/client/about/overview/Index";

export const metadata: Metadata = pageMetadata({
  title: "Overview | Gulf Cryo",
  description: "Established in Kuwait in 1953, Gulf Cryo manufactures and distributes industrial, medical and specialty gases across 10 countries in the Middle East.",
  path: "/about/overview",
  image: "/assets/images/about/overview/right-bg.jpg",
});

const page = async () => {
  return <Index />;
};

export default page;
