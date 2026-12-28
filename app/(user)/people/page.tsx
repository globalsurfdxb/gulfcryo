import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import Index from "@/app/components/client/people/Index";

export const metadata: Metadata = pageMetadata({
  title: "Our People | Gulf Cryo",
  description: "Meet the people behind Gulf Cryo. Discover our core values, our culture and the stories of teams driving safety, innovation and excellence.",
  path: "/people",
  image: "/assets/images/people/together/1.jpg",
});

const page = async () => {
  return <Index />;
};

export default page;
