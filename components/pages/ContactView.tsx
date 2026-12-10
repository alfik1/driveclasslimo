import Icon from "@/components/common/Icon";
import JsonLd from "@/components/common/JsonLd";
import MapEmbed from "@/components/common/MapEmbed";
import PageHero from "@/components/common/PageHero";
import ContactForm from "@/components/forms/ContactForm";
import { getContent } from "@/constants/content";
import type { Locale } from "@/constants/routes";
import { CONTACT } from "@/constants/site";
import { mailLink, telLink, whatsappLink } from "@/lib/contact";
import { breadcrumbSchema } from "@/lib/seo";

export default function ContactView({ locale }: { locale: Locale }) {
  const { common, pages } = getContent(locale);
  const { contact } = common;
  const details = [
    { icon: "phone", label: contact.call, value: CONTACT.phoneDisplay, href: telLink },
    {
      icon: "whatsapp",
      label: contact.whatsapp,
      value: CONTACT.phoneDisplay,
      href: whatsappLink(common.messages.hello),
    },
    { icon: "mail", label: contact.email, value: CONTACT.email, href: mailLink },
  ] as const;

  return (
    <>
      <PageHero locale={locale} title={pages.contact.title} intro={pages.contact.intro} current={common.nav.contact} />
      <section className="section">
        <div className="container contact-grid">
          <div>
            <h2 className="display contact-heading">{contact.detailsTitle}</h2>
            <ul className="contact-list">
              {details.map((item) => (
                <li key={item.icon}>
                  <a href={item.href}>
                    <span className="contact-icon">
                      <Icon name={item.icon} />
                    </span>
                    <span>
                      <strong>{item.label}</strong>
                      <bdi dir="ltr">{item.value}</bdi>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="contact-address">
              {common.footer.address} <br />
              {common.area}
            </p>
          </div>
          <div>
            <h2 className="display contact-heading">{contact.formTitle}</h2>
            <ContactForm text={common.contactForm} />
          </div>
        </div>
      </section>
      <section className="section page-sections-follow">
        <div className="container">
          <h2 className="display page-sections-subtitle">{contact.mapTitle}</h2>
          <MapEmbed locale={locale} place={CONTACT.mapQuery} />
        </div>
      </section>
      <JsonLd data={breadcrumbSchema(locale, "contact")} />
    </>
  );
}
