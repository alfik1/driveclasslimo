import Link from "next/link";
import { notFound } from "next/navigation";
import BlogContent from "@/components/blog/BlogContent";
import JsonLd from "@/components/common/JsonLd";
import PageHero from "@/components/common/PageHero";
import { uploadUrl } from "@/constants/admin";
import { BLOG_TEXT, blogPath } from "@/constants/blog";
import type { Locale } from "@/constants/routes";
import { SITE } from "@/constants/site";
import { getBlogPostLive } from "@/lib/blog-api";
import { formatBlogDate } from "@/lib/blog-date";

/** One article: title, date, photo and text from the admin panel. */
export default async function BlogPostView({ locale, slug }: { locale: Locale; slug: string }) {
  const text = BLOG_TEXT[locale];
  const post = await getBlogPostLive(locale, slug);
  if (!post) notFound();

  return (
    <>
      <PageHero locale={locale} title={post.title} intro={post.excerpt} current={text.crumb} />
      <article className="blog-section">
        <div className="container blog-article">
          {post.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="blog-cover" src={uploadUrl(post.image)} alt={post.title} />
          )}
          {post.publishedAt && (
            <p className="blog-date">
              {text.published}: <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt, locale)}</time>
            </p>
          )}
          <BlogContent text={post.content} />
          <Link className="blog-back" href={blogPath(locale)}>
            {text.back}
          </Link>
        </div>
      </article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          image: post.image ? [uploadUrl(post.image)] : undefined,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          inLanguage: locale,
          publisher: { "@type": "Organization", name: SITE.name },
        }}
      />
    </>
  );
}
