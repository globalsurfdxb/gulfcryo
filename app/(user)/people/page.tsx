import type { Metadata } from "next";
import Index from "@/app/components/client/people/Index";

export const metadata: Metadata = {
  title: "Our People | Gulf Cryo",
};

const page = async () => {
  return <Index />;
};

export default page;
