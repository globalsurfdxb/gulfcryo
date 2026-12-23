import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Index from "@/app/components/client/solutions/details/Index";
import { getSolution, solutionsData } from "@/app/components/client/solutions/details/data";

type Props = {
  params: Promise<{ slug: string }>;
};

export const generateStaticParams = () => solutionsData.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const { slug } = await params;
  const solution = getSolution(slug);
  return { title: solution ? `${solution.title} | Gulf Cryo` : "Solutions | Gulf Cryo" };
};

const page = async ({ params }: Props) => {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();
  return <Index solution={solution} />;
};

export default page;
