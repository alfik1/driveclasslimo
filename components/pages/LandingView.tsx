import Image from "next/image";
import Link from "next/link";
import FleetGrid from "@/components/cards/FleetGrid";
import BlockSection from "@/components/common/BlockSection";
import Button from "@/components/common/Button";
import CtaBand from "@/components/common/CtaBand";
import Faq from "@/components/common/Faq";
import Icon from "@/components/common/Icon";
import JsonLd from "@/components/common/JsonLd";
import MapEmbed from "@/components/common/MapEmbed";
import PageHero from "@/components/common/PageHero";
import { fill, getContent } from "@/constants/content";
import { LANDING, type LandingId } from "@/constants/landing";
import { pagePath, type Locale } from "@/constants/routes";
import { whatsappLink } from "@/lib/contact";
import { breadcrumbSchema, serviceSchema } from "@/lib/seo";

/** Layout of every city, service and GCC route page. */
export default function LandingView({ locale, page }: { locale: Locale; page: LandingId }) {
  const { common, pages } = getContent(locale);
  const content = pages.landing[page];
  const { image, related, map } = LANDING[page];

  return (
    <>
      <PageHero locale={locale} title={content.title} intro={content.intro} current={common.nav[page]} />

      <section className="section">
        <div className="container page-sections-split">
          <div>
            {content.lead.map((paragraph) => (
              <p key={paragraph} className="page-sections-lead">
                {paragraph}
              </p>
            ))}
            <h2 className="display page-sections-subtitle">{common.landing.detailsTitle}</h2>
            <ul className="page-sections-checks">
              {content.details.map((item) => (
                <li key={item}>
                  <Icon name="check" size={24} /> {item}
                </li>
              ))}
            </ul>
            <div className="page-sections-actions">
              <Button
                href={whatsappLink(fill(common.messages.price, { name: common.nav[page] }))}
                target="_blank"
                rel="noopener noreferrer"
              >
                {common.landing.whatsapp}
              </Button>
              <Button href={pagePath(locale, "booking")} variant="outline-dark">
                {common.landing.online}
              </Button>
            </div>
          </div>
          <div className="page-sections-media">
            <Image
              src={image}
              alt={content.imageAlt}
              fill
              sizes="(max-width: 767px) 100vw, 600px"
              loading="eager"
              className="page-sections-cover"
            />
          </div>
        </div>
      </section>

      <BlockSection locale={locale} title={content.servicesTitle} items={content.services} shaded />
      {content.extra && <BlockSection locale={locale} title={content.extra.title} items={content.extra.items} />}

      <section className="section">
        <div className="container">
          <h2 className="display page-sections-subtitle">{common.fleet.heading}</h2>
          <FleetGrid locale={locale} />
        </div>
      </section>

      {map && (
        <section className="section page-sections-follow">
          <div className="container">
            <h2 className="display page-sections-subtitle">{common.contact.mapTitle}</h2>
            <MapEmbed locale={locale} place={map} />
          </div>
        </section>
      )}

      <Faq title={common.faqTitle} items={content.faqs} />

      <section className="section page-sections-follow">
        <div className="container">
          <h2 className="display page-sections-subtitle">{common.landing.relatedTitle}</h2>
          <ul className="page-sections-chips">
            {related.map((id) => (
              <li key={id}>
                <Link href={pagePath(locale, id)}>{common.nav[id]}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand locale={locale} />
      <JsonLd data={serviceSchema(locale, page, content.title)} />
      <JsonLd data={breadcrumbSchema(locale, page)} />
    </>
  );
}
