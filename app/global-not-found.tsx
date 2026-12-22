import "./globals.css";
import type { Metadata } from "next";
import SiteFrame, { siteMetadata, siteViewport } from "@/app/components/common/SiteFrame";
import NotFoundView from "@/app/components/common/NotFoundView";

export const metadata: Metadata = {
  ...siteMetadata,
  title: "Page Not Found | Gulf Cryo",
};
export const viewport = siteViewport;

export default function GlobalNotFound() {
  return (
    <SiteFrame intro={false}>
      <NotFoundView />
    </SiteFrame>
  );
}
