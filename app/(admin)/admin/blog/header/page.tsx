import type { Metadata } from "next";
import BlogHeaderForm from "@/components/admin/BlogHeaderForm";

export const metadata: Metadata = { title: "Blog page header" };

export default function Page() {
  return <BlogHeaderForm />;
}
