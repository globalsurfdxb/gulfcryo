import type { Metadata } from "next";
import Index from "@/app/components/client/home/Index";
import JsonLd from "@/app/components/common/JsonLd";
import { pageMetadata } from "@/app/lib/seo";
import { organizationSchema } from "@/app/lib/structuredData";

export const metadata: Metadata = pageMetadata({
  title: "Gulf Cryo | Industrial Gases Across the Middle East",
  description: "Industrial and medical gases, CO₂ recovery, hydrogen and applied gas technology for industries across the Middle East, backed by over 70 years of experience.",
  path: "/",
});

const page = async () => {
  return (
    <>
      <JsonLd data={organizationSchema} />
      <Index />
    </>
  );
};

export default page;
