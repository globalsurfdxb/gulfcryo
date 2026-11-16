import type { Metadata, Viewport } from "next";
import "@/app/globals.css";
import LenisProvider from "@/app/components/providers/LenisProvider";
import Header from "@/app/components/common/Header";
import Footer from "@/app/components/common/Footer";
import { headerData, footerData } from "@/app/components/common/data";

export const metadata: Metadata = {
  title: "Gulf Cryo",
  description: "Gulf Cryo",
  // staging: keep every page out of search results (remove at launch, with the header in next.config.ts)
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export const viewport: Viewport = {
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <LenisProvider>
          <Header data={headerData} />
          {children}
          <Footer data={footerData} />
        </LenisProvider>
      </body>
    </html>
  );
}
