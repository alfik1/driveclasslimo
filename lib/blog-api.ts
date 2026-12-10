import { cacheLife } from "next/cache";
import { ADMIN_API_URL } from "@/constants/admin";
import type { Locale } from "@/constants/routes";

export type BlogCard = { slug: string; title: string; excerpt: string; image: string | null; publishedAt: string | null };
export type BlogPage = { header: { title: string; text: string }; posts: BlogCard[] };
export type BlogPost = BlogCard & { content: string; updatedAt: string };

/** Blog page data for the page itself: read fresh on every visit, so a new post shows at once. */
export async function getBlogPageLive(locale: Locale): Promise<BlogPage | null> {
  try {
    const response = await fetch(`${ADMIN_API_URL}/api/blog?lang=${locale}`, { cache: "no-store" });
    return response.ok ? ((await response.json()) as BlogPage) : null;
  } catch {
    return null;
  }
}

/** One post for the page itself, read fresh on every visit */
export async function getBlogPostLive(locale: Locale, slug: string): Promise<BlogPost | null> {
  try {
    const response = await fetch(`${ADMIN_API_URL}/api/blog/${encodeURIComponent(slug)}?lang=${locale}`, { cache: "no-store" });
    return response.ok ? ((await response.json()) as { post: BlogPost }).post : null;
  } catch {
    return null;
  }
}

/** Same data for the search engine tags (title, description, photo). Cached for 30 seconds. */
export async function getBlogPage(locale: Locale): Promise<BlogPage | null> {
  "use cache";
  cacheLife({ stale: 30, revalidate: 30, expire: 300 });
  try {
    const response = await fetch(`${ADMIN_API_URL}/api/blog?lang=${locale}`);
    return response.ok ? ((await response.json()) as BlogPage) : null;
  } catch {
    return null;
  }
}

/** Cached copy of one post, for the search engine tags */
export async function getBlogPost(locale: Locale, slug: string): Promise<BlogPost | null> {
  "use cache";
  cacheLife({ stale: 30, revalidate: 30, expire: 300 });
  try {
    const response = await fetch(`${ADMIN_API_URL}/api/blog/${encodeURIComponent(slug)}?lang=${locale}`);
    return response.ok ? ((await response.json()) as { post: BlogPost }).post : null;
  } catch {
    return null;
  }
}
