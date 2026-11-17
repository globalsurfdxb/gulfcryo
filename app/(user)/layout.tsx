import type { Metadata, Viewport } from "next";
import "@/app/globals.css";
import LenisProvider from "@/app/components/providers/LenisProvider";
import Header from "@/app/components/common/Header";
import Footer from "@/app/components/common/Footer";
import Intro from "@/app/components/common/Intro";
import { headerData, footerData } from "@/app/components/common/data";

export const metadata: Metadata = {
  title: "Gulf Cryo",
  description: "Gulf Cryo",
  // staging only: noindex (+ header in next.config.ts), remove at launch
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export const viewport: Viewport = {
  colorScheme: "light",
};

// INTRO=false in .env.local skips the intro while developing; production always plays it
const showIntro = process.env.NODE_ENV !== "development" || process.env.INTRO !== "false";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <LenisProvider>
          {showIntro && <Intro />}
          <Header data={headerData} />
          {/* page content slides up off the footer, which waits underneath (footer reveal) */}
          <main className="relative z-10 bg-background shadow-[0_24px_48px_rgb(0_0_0/0.18)]">{children}</main>
          <Footer data={footerData} />
        </LenisProvider>
      </body>
    </html>
  );
}
