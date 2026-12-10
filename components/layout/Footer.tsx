import { cacheLife } from "next/cache";
import Link from "next/link";
import Icon from "@/components/common/Icon";
import Logo from "@/components/common/Logo";
import { BLOG_TEXT, blogPath } from "@/constants/blog";
import { getContent } from "@/constants/content";
import { FOOTER_BOTTOM, FOOTER_COLUMNS } from "@/constants/navigation";
import { pagePath, type Locale } from "@/constants/routes";
import { CONTACT, SITE, SOCIAL_LINKS } from "@/constants/site";
import { mailLink, telLink } from "@/lib/contact";

// Cached so the page can still be prerendered (Cache Components)
async function getYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default async function Footer({ locale }: { locale: Locale }) {
  const year = await getYear();
  const { common } = getContent(locale);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <Logo href={pagePath(locale, "home")} />
          <ul className="footer-social">
            {SOCIAL_LINKS.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.label}>
                  <Icon name={item.icon} size={26} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="footer-brand">
          <strong>{common.tagline}</strong>
          <span>{common.area}</span>
        </p>

        <div className="footer-columns">
          {FOOTER_COLUMNS.map((column) => (
            <nav key={column.id} aria-label={common.groups[column.id]}>
              <h2 className="footer-heading">{common.groups[column.id]}</h2>
              <ul className="footer-links">
                {column.pages.map((page) => (
                  <li key={page}>
                    <Link href={pagePath(locale, page)}>{common.nav[page]}</Link>
                  </li>
                ))}
                {column.id === "company" && (
                  <li>
                    <Link href={blogPath(locale)}>{BLOG_TEXT[locale].crumb}</Link>
                  </li>
                )}
              </ul>
            </nav>
          ))}
        </div>

        <address className="footer-contact">
          <a href={telLink}>
            <Icon name="phone" size={20} /> <bdi dir="ltr">{CONTACT.phoneDisplay}</bdi>
          </a>
          <a href={mailLink}>
            <Icon name="mail" size={20} /> <bdi dir="ltr">{CONTACT.email}</bdi>
          </a>
          <span>
            <Icon name="pin" size={20} /> {common.footer.address}
          </span>
        </address>

        <div className="footer-bottom">
          <ul>
            {FOOTER_BOTTOM.map((page) => (
              <li key={page}>
                <Link href={pagePath(locale, page)}>{common.nav[page]}</Link>
              </li>
            ))}
            <li>
              <Link href={blogPath(locale)}>{BLOG_TEXT[locale].crumb}</Link>
            </li>
          </ul>
          <p>
            © {SITE.name} {year}
          </p>
        </div>
      </div>
    </footer>
  );
}
