import { Suspense } from "react";
import BlogPostView from "@/components/blog/BlogPostView";
import { blogPostMetadata } from "@/components/blog/blog-metadata";

// Posts are added in the admin panel at any time, so the address is read when the page is opened
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return blogPostMetadata("en", (await params).slug);
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  return (
    <Suspense>
      <BlogPostView locale="en" slug={slug} />
    </Suspense>
  );
}
