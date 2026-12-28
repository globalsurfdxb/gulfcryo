import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import Index from "@/app/components/client/contact/Index";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us | Gulf Cryo",
  description: "Contact Gulf Cryo for sales, media, careers and general enquiries. We operate in 10 countries with 30 production and distribution sites across the region.",
  path: "/contact",
  image: "/assets/images/contact/uae.jpg",
});

const page = async () => {
  return <Index />;
};

export default page;
