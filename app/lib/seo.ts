import type { Metadata } from "next";

export const SITE_NAME = "Gulf Cryo";

const host = process.env.SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "http://localhost:3000";
export const SITE_URL = (host.startsWith("http") ? host : `https://${host}`).replace(/\/$/, "");

export const SITE_LIVE = process.env.SITE_LIVE === "true";

export const robots: Metadata["robots"] = SITE_LIVE
  ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } }
  : { index: false, follow: false, googleBot: { index: false, follow: false } };

const DEFAULT_IMAGE = "/assets/images/home/hero/bg.jpg";

export const absoluteUrl = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;
export const shareImage = (src: string) => absoluteUrl(`/_next/image?url=${encodeURIComponent(src)}&w=1200&q=75`);

export const plainText = (html: string) => html.replace(/<\/(p|h[1-6]|li)>|<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

const summary = (text: string, max = 160) => {
  const plain = plainText(text);
  if (plain.length <= max) return plain;
  const sentence = plain.slice(0, max).match(/^.*[.!?](?=\s|$)/)?.[0];
  return sentence && sentence.length > 80 ? sentence : `${plain.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
};

type PageMeta = {
  title: string;
  description: string;
  path: string;
  image?: string;
  publishedTime?: string;
};

export const pageMetadata = ({ title, description, path, image = DEFAULT_IMAGE, publishedTime }: PageMeta): Metadata => {
  const text = summary(description);
  const images = [shareImage(image)];
  const shared = { title, description: text, url: absoluteUrl(path), siteName: SITE_NAME, locale: "en_US", images };

  return {
    title,
    description: text,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: publishedTime ? { ...shared, type: "article", publishedTime } : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description: text, images },
  };
};
