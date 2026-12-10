import FleetGrid from "@/components/cards/FleetGrid";
import BlockSection from "@/components/common/BlockSection";
import CtaBand from "@/components/common/CtaBand";
import Faq from "@/components/common/Faq";
import JsonLd from "@/components/common/JsonLd";
import PageHero from "@/components/common/PageHero";
import { getContent } from "@/constants/content";
import type { Locale } from "@/constants/routes";
import { breadcrumbSchema } from "@/lib/seo";

export default function FleetView({ locale }: { locale: Locale }) {
  const { common, pages } = getContent(locale);
  const { title, intro, detailsTitle, details, faqs } = pages.fleet;

  return (
    <>
      <PageHero locale={locale} title={title} intro={intro} current={common.nav.fleet} />
      <section className="section">
        <div className="container">
          <h2 className="display page-sections-subtitle">{common.fleet.heading}</h2>
          <FleetGrid locale={locale} />
        </div>
      </section>
      <BlockSection locale={locale} title={detailsTitle} items={details} shaded />
      <Faq title={common.faqTitle} items={faqs} />
      <CtaBand locale={locale} />
      <JsonLd data={breadcrumbSchema(locale, "fleet")} />
    </>
  );
}
