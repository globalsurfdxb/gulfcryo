import type { Metadata } from "next";
import Index from "@/app/components/client/products/Index";

export const metadata: Metadata = {
  title: "Products & Services | Gulf Cryo",
};

const page = async () => {
  return <Index />;
};

export default page;
