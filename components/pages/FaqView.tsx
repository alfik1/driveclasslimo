import CtaBand from "@/components/common/CtaBand";
import Faq from "@/components/common/Faq";
import JsonLd from "@/components/common/JsonLd";
import PageHero from "@/components/common/PageHero";
import { getContent } from "@/constants/content";
import type { Locale } from "@/constants/routes";
import { breadcrumbSchema, faqSchema } from "@/lib/seo";

/** All questions, grouped by topic, with one combined FAQ schema for search engines. */
export default function FaqView({ locale }: { locale: Locale }) {
  const { common, pages } = getContent(locale);
  const { title, intro, jumpLabel, groups } = pages.faq;

  return (
    <>
      <PageHero locale={locale} title={title} intro={intro} current={common.nav.faq} />
      <nav className="faq-topics" aria-label={jumpLabel}>
        <div className="container">
          <ul>
            {groups.map((group) => (
              <li key={group.id}>
                <a href={`#faq-${group.id}`}>{group.title}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      {groups.map((group) => (
        <Faq key={group.id} id={`faq-${group.id}`} title={group.title} items={group.items} schema={false} />
      ))}
      <CtaBand locale={locale} />
      <JsonLd data={faqSchema(groups.flatMap((group) => group.items))} />
      <JsonLd data={breadcrumbSchema(locale, "faq")} />
    </>
  );
}
