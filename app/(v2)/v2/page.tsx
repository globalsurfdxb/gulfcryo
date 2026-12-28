import type { Metadata } from "next";
import Index from "@/app/components/client/home/Index";
import { absoluteUrl } from "@/app/lib/seo";

export const metadata: Metadata = {
  title: "Gulf Cryo",
  alternates: { canonical: absoluteUrl("/") },
  robots: { index: false, follow: false },
};

// same home page as /, rendered under the always-animate layout
const page = async () => {
  return <Index />;
};

export default page;
