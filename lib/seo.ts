import type { Metadata } from "next";
import { getContent } from "@/constants/content";
import type { Faq } from "@/constants/content/types";
import { SHARE_PHOTOS } from "@/constants/images";
import { LANDING, isLanding } from "@/constants/landing";
import { LOCALES, PAGE_IDS, pagePath, type Locale, type PageId } from "@/constants/routes";
import { SEO } from "@/constants/seo";
import { CONTACT, LOGO, SITE } from "@/constants/site";
import { resolvePhoto } from "@/lib/fleet-photos";

const OG_LOCALE: Record<Locale, string> = { en: "en_US", ar: "ar_SA" };

export const absoluteUrl = (path: string) => new URL(path, SITE.url).toString();

/** Full address of the photo that represents a page */
export const sharePhoto = (page: PageId) => absoluteUrl(resolvePhoto(SHARE_PHOTOS[page]));

/** Links between the English and Arabic version of a page */
export const languageAlternates = (page: PageId) => ({
  ...Object.fromEntries(LOCALES.map((locale) => [locale, pagePath(locale, page)])),
  "x-default": pagePath("en", page),
});

/** Builds all meta tags for one page from its entry in constants/seo.ts */
export function buildMetadata(locale: Locale, page: PageId): Metadata {
  const { title, description, keywords } = SEO[locale][page];
  const path = pagePath(locale, page);
  const image = { url: sharePhoto(page), alt: title };

  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: path, languages: languageAlternates(page) },
    // Lets search engines show large photos and full text previews
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter((item) => item !== locale).map((item) => OG_LOCALE[item]),
      url: path,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

/** Used for addresses that do not exist */
export const notFoundMetadata = (locale: Locale): Metadata => ({
  title: { absolute: `${getContent(locale).common.notFound.title} | ${SITE.name}` },
  robots: { index: false },
});

const businessId = () => absoluteUrl("/#business");

const places = (names: string[]) => names.map((name) => ({ "@type": "Place", name }));

const SERVICE_PAGES = PAGE_IDS.filter(isLanding);

/** Site name for search results, added to the home page */
export const websiteSchema = (locale: Locale) => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.name,
  alternateName: SITE.alternateName,
  url: absoluteUrl(pagePath(locale, "home")),
  inLanguage: locale,
});

/** Local business information, added to every page */
export const businessSchema = (locale: Locale) => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": businessId(),
  name: SITE.name,
  alternateName: SITE.alternateName,
  slogan: getContent(locale).common.slogan,
  description: SEO[locale].home.description,
  url: absoluteUrl(pagePath(locale, "home")),
  logo: absoluteUrl(LOGO.src),
  image: sharePhoto("home"),
  telephone: CONTACT.phone,
  email: CONTACT.email,
  address: { "@type": "PostalAddress", addressLocality: "Riyadh", addressCountry: SITE.country },
  hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.mapQuery)}`,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: getContent(locale).common.slogan,
    itemListElement: SERVICE_PAGES.map((page) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: getContent(locale).common.nav[page],
        url: absoluteUrl(pagePath(locale, page)),
      },
    })),
  },
  areaServed: places([
    "Riyadh",
    "Dammam",
    "Al Khobar",
    "Dhahran",
    "Qatar",
    "Bahrain",
    "United Arab Emirates",
    "Kuwait",
    "Oman",
  ]),
});

export function serviceSchema(locale: Locale, page: PageId, name: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description: SEO[locale][page].description,
    image: sharePhoto(page),
    url: absoluteUrl(pagePath(locale, page)),
    inLanguage: locale,
    provider: { "@type": "LocalBusiness", "@id": businessId(), name: SITE.name },
    areaServed: isLanding(page) ? places(LANDING[page].areas) : undefined,
  };
}

export const faqSchema = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
});

export const breadcrumbSchema = (locale: Locale, page: PageId) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: (["home", page] as const).map((id, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: getContent(locale).common.nav[id],
    item: absoluteUrl(pagePath(locale, id)),
  })),
});
