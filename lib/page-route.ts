/** Shared logic of the [...slug] page in each language. */
import type { Metadata } from "next";
import { PAGE_IDS, findPage, PAGE_PATHS, type Locale, type PageId } from "@/constants/routes";
import { buildMetadata, notFoundMetadata } from "@/lib/seo";

type InnerPageId = Exclude<PageId, "home">;

export const pageParams = () =>
  PAGE_IDS.filter((page) => page !== "home").map((page) => ({ slug: PAGE_PATHS[page].slice(1).split("/") }));

export const findInnerPage = (slug: string[]) => findPage(slug) as InnerPageId | undefined;

export function pageMetadata(locale: Locale, slug: string[]): Metadata {
  const page = findInnerPage(slug);
  return page ? buildMetadata(locale, page) : notFoundMetadata(locale);
}
