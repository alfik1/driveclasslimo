/**
 * Every page address of the website.
 * English pages start at "/", Arabic pages start at "/ar".
 */
export const LOCALES = ["en", "ar"] as const;

export type Locale = (typeof LOCALES)[number];

export const PAGE_PATHS = {
  home: "/",
  riyadh: "/riyadh-chauffeur-service",
  dammam: "/dammam-chauffeur-service",
  khobar: "/al-khobar-chauffeur-service",
  airport: "/airport-transfers",
  corporate: "/corporate-chauffeur-service",
  vip: "/vip-transportation",
  gcc: "/gcc-cross-border-transfers",
  qatar: "/saudi-to-qatar",
  bahrain: "/saudi-to-bahrain",
  uae: "/saudi-to-uae",
  kuwait: "/saudi-to-kuwait",
  oman: "/saudi-to-oman",
  fleet: "/fleet",
  booking: "/booking",
  faq: "/faq",
  contact: "/contact",
} as const;

export type PageId = keyof typeof PAGE_PATHS;

export const PAGE_IDS = Object.keys(PAGE_PATHS) as PageId[];

export const pagePath = (locale: Locale, page: PageId) => {
  if (locale === "en") return PAGE_PATHS[page];
  return page === "home" ? `/${locale}` : `/${locale}${PAGE_PATHS[page]}`;
};

/** The page for the part of the address after "/" or "/ar/" */
export const findPage = (slug: string[]) =>
  PAGE_IDS.find((page) => page !== "home" && PAGE_PATHS[page] === `/${slug.join("/")}`);

/** The same page in the other language. Unknown addresses go to that home page. */
export const switchLocalePath = (pathname: string, to: Locale) => {
  const page = PAGE_IDS.find((id) => LOCALES.some((locale) => pagePath(locale, id) === pathname));
  return pagePath(to, page ?? "home");
};
