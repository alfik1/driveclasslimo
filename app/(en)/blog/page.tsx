import { Suspense } from "react";
import BlogView from "@/components/blog/BlogView";
import { blogPageMetadata } from "@/components/blog/blog-metadata";

export const generateMetadata = () => blogPageMetadata("en");

export default function BlogPage() {
  return (
    <Suspense>
      <BlogView locale="en" />
    </Suspense>
  );
}
