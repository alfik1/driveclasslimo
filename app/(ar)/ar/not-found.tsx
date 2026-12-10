import type { Metadata } from "next";
import NotFoundView from "@/components/pages/NotFoundView";
import { notFoundMetadata } from "@/lib/seo";

export const metadata: Metadata = notFoundMetadata("ar");

export default function NotFound() {
  return <NotFoundView locale="ar" />;
}
