import type { Locale } from "../routes";
import arCommon from "./ar/common";
import arHome from "./ar/home";
import arPages from "./ar/pages";
import enCommon from "./en/common";
import enHome from "./en/home";
import enPages from "./en/pages";
import type { Content } from "./types";

const CONTENT: Record<Locale, Content> = {
  en: { common: enCommon, home: enHome, pages: enPages },
  ar: { common: arCommon, home: arHome, pages: arPages },
};

export const getContent = (locale: Locale) => CONTENT[locale];

/** Replaces {name} style words inside a text */
export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (match, key) => String(values[key] ?? match));
