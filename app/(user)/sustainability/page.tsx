import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import Index from "@/app/components/client/sustainability/Index";

export const metadata: Metadata = pageMetadata({
  title: "Sustainability | Gulf Cryo",
  description: "Gulf Cryo’s sustainability vision: carbon reduction, energy efficiency, green hydrogen, water management and progress towards a greener tomorrow.",
  path: "/sustainability",
  image: "/assets/images/sustainability/sustainable.jpg",
});

const page = async () => {
  return <Index />;
};

export default page;
