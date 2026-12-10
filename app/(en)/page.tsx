import type { Metadata } from "next";
import HomeView from "@/components/pages/HomeView";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("en", "home");

export default function HomePage() {
  return <HomeView locale="en" />;
}
