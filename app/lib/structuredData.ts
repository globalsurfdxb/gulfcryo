import type { NewsDetail } from "@/app/components/common/news/types";
import { footerData } from "@/app/components/common/data";
import { SITE_NAME, SITE_URL, absoluteUrl, plainText, shareImage } from "./seo";
import { isoDate } from "./isoDate";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME,
      url: SITE_URL,
      logo: absoluteUrl("/apple-icon.png"),
      foundingDate: "1953",
      email: "info@gulfcryo.com",
      sameAs: footerData.socials.map(({ href }) => href),
    },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL, inLanguage: "en", publisher: { "@id": ORGANIZATION_ID } },
  ],
};

export const breadcrumbSchema = (items: { name: string; path?: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(({ name, path }, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    ...(path && { item: absoluteUrl(path) }),
  })),
});

export const articleSchema = (news: NewsDetail) => ({
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  headline: news.title,
  description: plainText(news.excerpt),
  image: [shareImage(news.image)],
  datePublished: isoDate(news.date),
  mainEntityOfPage: absoluteUrl(`/news/${news.slug}`),
  author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  publisher: { "@type": "Organization", name: SITE_NAME, logo: { "@type": "ImageObject", url: absoluteUrl("/apple-icon.png") } },
});
