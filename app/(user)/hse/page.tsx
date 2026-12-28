import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import Index from "@/app/components/client/hse/Index";

export const metadata: Metadata = pageMetadata({
  title: "SHEQ – Safety, Health, Environment & Quality | Gulf Cryo",
  description: "How Gulf Cryo protects people and the environment: HSE policies, quality assurance, ISO certifications and safety performance reports.",
  path: "/hse",
  image: "/assets/images/hse/banner.jpg",
});

const page = async () => {
  return <Index />;
};

export default page;
