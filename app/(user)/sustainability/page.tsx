import type { Metadata } from "next";
import Index from "@/app/components/client/sustainability/Index";

export const metadata: Metadata = {
  title: "Sustainability | Gulf Cryo",
};

const page = async () => {
  return <Index />;
};

export default page;
