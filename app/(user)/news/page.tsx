import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import Index from "@/app/components/client/news/Index";

export const metadata: Metadata = pageMetadata({
  title: "News | Gulf Cryo",
  description: "The latest Gulf Cryo news on hydrogen, carbon capture, healthcare, sustainability and the people behind our industrial gas operations.",
  path: "/news",
  image: "/assets/images/news/industry-smoke.jpg",
});

const page = async () => {
  return <Index />;
};

export default page;
