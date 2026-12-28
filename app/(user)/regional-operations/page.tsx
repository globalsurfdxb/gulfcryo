import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import Index from "@/app/components/client/regional-operations/Index";

export const metadata: Metadata = pageMetadata({
  title: "Regional Operations | Gulf Cryo",
  description: "Gulf Cryo’s plants and distribution hubs across the Middle East keep industrial, medical and specialty gases supplied reliably and at scale.",
  path: "/regional-operations",
  image: "/assets/images/regional-operations/banner.jpg",
});

const page = async () => {
  return <Index />;
};

export default page;
