import type { ReactNode } from "react";
import "@/app/globals.css";
import SiteFrame, { siteMetadata, siteViewport } from "@/app/components/common/SiteFrame";

export const metadata = siteMetadata;
export const viewport = siteViewport;

// /v2: same site, but animations always run, whatever the device's reduce-motion setting
export default function V2RootLayout({ children }: { children: ReactNode }) {
  return <SiteFrame alwaysAnimate>{children}</SiteFrame>;
}
