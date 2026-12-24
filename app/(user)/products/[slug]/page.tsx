import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Index from "@/app/components/client/products/details/Index";
import { getProduct, productsData } from "@/app/components/client/products/details/data";

type Props = {
  params: Promise<{ slug: string }>;
};

export const generateStaticParams = () => productsData.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const { slug } = await params;
  const product = getProduct(slug);
  return { title: product ? `${product.title} | Gulf Cryo` : "Products & Services | Gulf Cryo" };
};

const page = async ({ params }: Props) => {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  return <Index product={product} />;
};

export default page;
