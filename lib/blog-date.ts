import type { Locale } from "@/constants/routes";

/** "9 December 2026" / the same in Arabic, always in UTC so the server and browser agree */
export const formatBlogDate = (value: string, locale: Locale) =>
  new Intl.DateTimeFormat(locale === "ar" ? "ar-SA" : "en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(value));
