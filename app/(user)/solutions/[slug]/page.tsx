import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/app/components/common/JsonLd";
import { pageMetadata } from "@/app/lib/seo";
import { breadcrumbSchema } from "@/app/lib/structuredData";
import Index from "@/app/components/client/solutions/details/Index";
import { getSolution, solutionsData } from "@/app/components/client/solutions/details/data";

type Props = {
  params: Promise<{ slug: string }>;
};

export const generateStaticParams = () => solutionsData.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return { title: "Solutions | Gulf Cryo" };
  return pageMetadata({
    title: `${solution.title} | Gulf Cryo`,
    description: solution.expertise.description,
    path: `/solutions/${slug}`,
    image: solution.expertise.image,
  });
};

const page = async ({ params }: Props) => {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: solution.title }])} />
      <Index solution={solution} />
    </>
  );
};

export default page;
