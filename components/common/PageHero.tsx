import Link from "next/link";
import { getContent } from "@/constants/content";
import { pagePath, type Locale } from "@/constants/routes";

type PageHeroProps = {
  locale: Locale;
  title: string;
  intro: string;
  /** Last breadcrumb. Left out on the "page not found" screen. */
  current?: string;
};

export default function PageHero({ locale, title, intro, current }: PageHeroProps) {
  const { common } = getContent(locale);

  return (
    <section className="page-hero">
      <div className="container">
        <nav aria-label={common.breadcrumb}>
          <ol className="page-hero-crumbs">
            <li>
              <Link href={pagePath(locale, "home")}>{common.nav.home}</Link>
            </li>
            {current && <li aria-current="page">{current}</li>}
          </ol>
        </nav>
        <h1 className="display page-hero-title">{title}</h1>
        <p className="page-hero-intro">{intro}</p>
      </div>
    </section>
  );
}
