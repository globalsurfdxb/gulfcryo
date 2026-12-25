import type { Metadata } from "next";
import Index from "@/app/components/client/regional-operations/Index";

export const metadata: Metadata = {
  title: "Regional Operations | Gulf Cryo",
};

const page = async () => {
  return <Index />;
};

export default page;
