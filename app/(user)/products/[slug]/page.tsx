import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/app/components/common/JsonLd";
import { pageMetadata } from "@/app/lib/seo";
import { breadcrumbSchema } from "@/app/lib/structuredData";
import Index from "@/app/components/client/products/details/Index";
import { getProduct, productsData } from "@/app/components/client/products/details/data";

type Props = {
  params: Promise<{ slug: string }>;
};

export const generateStaticParams = () => productsData.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Products & Services | Gulf Cryo" };
  return pageMetadata({
    title: `${product.title} | Gulf Cryo`,
    description: product.overview.content,
    path: `/products/${slug}`,
    image: product.banner.image,
  });
};

const page = async ({ params }: Props) => {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Products & Services", path: "/products" }, { name: product.title }])} />
      <Index product={product} />
    </>
  );
};

export default page;
