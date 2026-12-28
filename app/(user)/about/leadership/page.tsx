import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import Index from "@/app/components/client/about/leadership/Index";

export const metadata: Metadata = pageMetadata({
  title: "Leadership | Gulf Cryo",
  description: "Read the Chairman’s message and meet the board of directors and executive team leading Gulf Cryo’s industrial gas business.",
  path: "/about/leadership",
  image: "/assets/images/home/hero/bg.jpg",
});

const page = async () => {
  return <Index />;
};

export default page;
