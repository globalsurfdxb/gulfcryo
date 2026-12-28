import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { preload } from "react-dom";
import { SITE_NAME, SITE_URL, robots } from "@/app/lib/seo";
import LenisProvider from "@/app/components/providers/LenisProvider";
import Header from "@/app/components/common/Header";
import Footer from "@/app/components/common/Footer";
import Intro from "@/app/components/common/Intro";
import { MotionModeProvider } from "@/app/components/common/motionMode";
import { headerData, footerData } from "@/app/components/common/data";

// shared by the / and /v2 root layouts
export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: "Gulf Cryo supplies industrial, medical and specialty gases across the Middle East.",
  robots,
};

export const siteViewport: Viewport = {
  colorScheme: "light",
};

// INTRO=false in .env.local skips the intro while developing; production always plays it
const showIntro = process.env.NODE_ENV !== "development" || process.env.INTRO !== "false";

type Props = {
  // ignore the device's reduce-motion setting (/v2)
  alwaysAnimate?: boolean;
  intro?: boolean;
  children: ReactNode;
};

const FONTS = [100, 300, 500, 700].map((weight) => `/assets/fonts/museosans_${weight}.woff2`);

const SiteFrame = ({ alwaysAnimate = false, intro = true, children }: Props) => {
  FONTS.forEach((href) => preload(href, { as: "font", type: "font/woff2", crossOrigin: "anonymous" }));

  return (
    <html lang="en" className="h-full antialiased" data-motion={alwaysAnimate ? "always" : undefined}>
      <body className="min-h-full flex flex-col">
        <MotionModeProvider alwaysAnimate={alwaysAnimate}>
          <LenisProvider alwaysAnimate={alwaysAnimate}>
            {showIntro && intro && <Intro />}
            <Header data={headerData} />
            {/* page content slides up off the footer, which waits underneath (footer reveal) */}
            <main className="relative z-10 bg-background shadow-[0_24px_48px_rgb(0_0_0/0.18)]">{children}</main>
            <Footer data={footerData} />
          </LenisProvider>
        </MotionModeProvider>
      </body>
    </html>
  );
};

export default SiteFrame;
