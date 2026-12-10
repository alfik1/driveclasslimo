import BlockSection from "@/components/common/BlockSection";
import Faq from "@/components/common/Faq";
import JsonLd from "@/components/common/JsonLd";
import PageHero from "@/components/common/PageHero";
import Booking from "@/components/booking/Booking";
import { getContent } from "@/constants/content";
import type { Locale } from "@/constants/routes";
import { breadcrumbSchema, serviceSchema } from "@/lib/seo";

export default function BookingView({ locale }: { locale: Locale }) {
  const { common, pages } = getContent(locale);
  const { title, intro, stepsTitle, steps, faqs } = pages.booking;

  return (
    <>
      <PageHero locale={locale} title={title} intro={intro} current={common.nav.booking} />
      <section className="page-sections-booking">
        <div className="container bk-page">
          <h2 className="srOnly">{common.header.bookRide}</h2>
          <Booking locale={locale} />
        </div>
      </section>
      <BlockSection locale={locale} title={stepsTitle} items={steps} />
      <Faq title={common.faqTitle} items={faqs} />
      <JsonLd data={serviceSchema(locale, "booking", title)} />
      <JsonLd data={breadcrumbSchema(locale, "booking")} />
    </>
  );
}
