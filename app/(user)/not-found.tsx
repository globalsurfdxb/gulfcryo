import type { Metadata } from "next";
import NotFoundView from "@/app/components/common/NotFoundView";

export const metadata: Metadata = {
  title: "Page Not Found | Gulf Cryo",
};

export default function NotFound() {
  return <NotFoundView />;
}
