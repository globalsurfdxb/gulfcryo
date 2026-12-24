import type { Metadata } from "next";
import Index from "@/app/components/client/hse/Index";

export const metadata: Metadata = {
  title: "SHEQ – Safety, Health, Environment & Quality | Gulf Cryo",
};

const page = async () => {
  return <Index />;
};

export default page;
