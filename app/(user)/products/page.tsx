import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import Index from "@/app/components/client/products/Index";

export const metadata: Metadata = pageMetadata({
  title: "Products & Services | Gulf Cryo",
  description: "Explore Gulf Cryo industrial gases: air gases, acetylene, carbon dioxide, hydrogen, helium, specialty gases and dry ice for industries across the Middle East.",
  path: "/products",
  image: "/assets/images/products/intro.jpg",
});

const page = async () => {
  return <Index />;
};

export default page;
