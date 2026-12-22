import type { Metadata } from "next";
import Index from "@/app/components/client/about/leadership/Index";

export const metadata: Metadata = {
  title: "Leadership | Gulf Cryo",
};

const page = async () => {
  return <Index />;
};

export default page;
