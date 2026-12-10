import { Suspense } from "react";
import BlogView from "@/components/blog/BlogView";
import { blogPageMetadata } from "@/components/blog/blog-metadata";

export const generateMetadata = () => blogPageMetadata("ar");

export default function BlogPage() {
  return (
    <Suspense>
      <BlogView locale="ar" />
    </Suspense>
  );
}
