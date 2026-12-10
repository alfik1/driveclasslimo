import type { Metadata } from "next";
import BlogList from "@/components/admin/BlogList";

export const metadata: Metadata = { title: "Blog posts" };

export default function Page() {
  return <BlogList />;
}
