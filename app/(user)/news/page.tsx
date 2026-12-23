import type { Metadata } from "next";
import Index from "@/app/components/client/news/Index";

export const metadata: Metadata = {
  title: "News | Gulf Cryo",
};

const page = async () => {
  return <Index />;
};

export default page;
