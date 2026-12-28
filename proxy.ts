import { NextResponse, type NextRequest } from "next/server";
import { newsData } from "@/app/components/client/news/data";
import { productsData } from "@/app/components/client/products/details/data";
import { solutionsData } from "@/app/components/client/solutions/details/data";

const known = new Set([
  ...newsData.items.map(({ slug }) => `/news/${slug}`),
  ...productsData.map(({ slug }) => `/products/${slug}`),
  ...solutionsData.map(({ slug }) => `/solutions/${slug}`),
]);

export const proxy = (request: NextRequest) =>
  known.has(request.nextUrl.pathname) ? NextResponse.next() : NextResponse.rewrite(new URL("/page-not-found", request.url));

export const config = {
  matcher: ["/news/:slug", "/products/:slug", "/solutions/:slug"],
};
