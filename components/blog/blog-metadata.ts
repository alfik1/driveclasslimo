import type { Metadata } from "next";
import { uploadUrl } from "@/constants/admin";
import { BLOG_TEXT, blogPath } from "@/constants/blog";
import type { Locale } from "@/constants/routes";
import { SITE } from "@/constants/site";
import { getBlogPage, getBlogPost } from "@/lib/blog-api";

const robots = { index: true, follow: true };

export async function blogPageMetadata(locale: Locale): Promise<Metadata> {
  const page = await getBlogPage(locale);
  const title = page?.header.title ?? BLOG_TEXT[locale].crumb;
  const description = page?.header.text || BLOG_TEXT[locale].metaDescription;
  return {
    title: `${title} | ${SITE.name}`,
    description,
    alternates: { canonical: blogPath(locale) },
    robots,
    openGraph: { type: "website", title, description, url: blogPath(locale) },
  };
}

export async function blogPostMetadata(locale: Locale, slug: string): Promise<Metadata> {
  const post = await getBlogPost(locale, slug);
  if (!post) return { title: BLOG_TEXT[locale].notFoundTitle, robots: { index: false, follow: false } };
  const images = post.image ? [{ url: uploadUrl(post.image), alt: post.title }] : undefined;
  return {
    title: `${post.title} | ${SITE.name}`,
    description: post.excerpt || post.content.slice(0, 160),
    alternates: { canonical: blogPath(locale, slug) },
    robots,
    openGraph: { type: "article", title: post.title, description: post.excerpt, url: blogPath(locale, slug), images },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt, images },
  };
}
