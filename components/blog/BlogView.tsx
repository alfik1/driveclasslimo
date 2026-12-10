import Link from "next/link";
import PageHero from "@/components/common/PageHero";
import { uploadUrl } from "@/constants/admin";
import { BLOG_TEXT, blogPath } from "@/constants/blog";
import type { Locale } from "@/constants/routes";
import { getBlogPageLive } from "@/lib/blog-api";
import { formatBlogDate } from "@/lib/blog-date";

/** Blog page: header title and text, then all published posts of this language. All of it is set in the admin panel. */
export default async function BlogView({ locale }: { locale: Locale }) {
  const text = BLOG_TEXT[locale];
  const page = await getBlogPageLive(locale);

  return (
    <>
      <PageHero locale={locale} title={page?.header.title ?? text.crumb} intro={page?.header.text ?? text.metaDescription} current={text.crumb} />
      <section className="blog-section">
        <div className="container">
          {!page && <p className="blog-empty">{text.unavailable}</p>}
          {page && page.posts.length === 0 && <p className="blog-empty">{text.empty}</p>}
          {page && page.posts.length > 0 && (
            <ul className="blog-grid">
              {page.posts.map((post) => (
                <li key={post.slug} className="blog-card">
                  <Link href={blogPath(locale, post.slug)} className="blog-card-link">
                    <span className="blog-card-photo">
                      {post.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={uploadUrl(post.image)} alt={post.title} loading="lazy" />
                      ) : null}
                    </span>
                    <span className="blog-card-body">
                      {post.publishedAt && <time className="blog-date">{formatBlogDate(post.publishedAt, locale)}</time>}
                      <span className="display blog-card-title">{post.title}</span>
                      {post.excerpt && <span className="blog-card-text">{post.excerpt}</span>}
                      <span className="blog-card-more">{text.readMore}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
