import type { MetadataRoute } from "next";
import { newsData } from "@/app/components/client/news/data";
import { productsData } from "@/app/components/client/products/details/data";
import { solutionsData } from "@/app/components/client/solutions/details/data";
import { absoluteUrl } from "@/app/lib/seo";
import { isoDate } from "@/app/lib/isoDate";

const PAGES = ["/", "/about/overview", "/about/leadership", "/products", "/regional-operations", "/sustainability", "/hse", "/people", "/news", "/contact"];

const sitemap = (): MetadataRoute.Sitemap => [
  ...PAGES.map((path) => ({ url: absoluteUrl(path) })),
  ...productsData.map(({ slug }) => ({ url: absoluteUrl(`/products/${slug}`) })),
  ...solutionsData.map(({ slug }) => ({ url: absoluteUrl(`/solutions/${slug}`) })),
  ...newsData.items.map(({ slug, date }) => ({ url: absoluteUrl(`/news/${slug}`), lastModified: isoDate(date) })),
];

export default sitemap;
