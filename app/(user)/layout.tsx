import "@/app/globals.css";
import SiteFrame, { siteMetadata, siteViewport } from "@/app/components/common/SiteFrame";

export const metadata = siteMetadata;
export const viewport = siteViewport;

// /: respects the device's reduce-motion setting
export default function RootLayout({ children }: LayoutProps<"/">) {
  return <SiteFrame>{children}</SiteFrame>;
}
