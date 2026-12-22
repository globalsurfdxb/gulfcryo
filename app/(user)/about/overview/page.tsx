import type { Metadata } from "next";
import Index from "@/app/components/client/about/overview/Index";

export const metadata: Metadata = {
  title: "Overview | Gulf Cryo",
};

const page = async () => {
  return <Index />;
};

export default page;
