import Link from "next/link";
import type { LinkBlock } from "@/constants/content/types";
import { getContent } from "@/constants/content";
import { pagePath, type Locale } from "@/constants/routes";

type BlockSectionProps = {
  locale: Locale;
  title: string;
  items: LinkBlock[];
  /** Grey background */
  shaded?: boolean;
};

/** A heading with a grid of short cards. Cards with a page also link to it. */
export default function BlockSection({ locale, title, items, shaded = false }: BlockSectionProps) {
  const { nav } = getContent(locale).common;

  return (
    <section className={`section ${shaded ? "page-sections-shaded" : ""}`}>
      <div className="container">
        <h2 className="display page-sections-subtitle">{title}</h2>
        <ul className="page-sections-cards">
          {items.map((item) => (
            <li key={item.title} className="page-sections-card">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              {item.page && (
                <Link href={pagePath(locale, item.page)} className="page-sections-more">
                  {nav[item.page]}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
