import type { Metadata } from "next";
import Index from "@/app/components/client/contact/Index";

export const metadata: Metadata = {
  title: "Contact Us | Gulf Cryo",
};

const page = async () => {
  return <Index />;
};

export default page;
