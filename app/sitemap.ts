import type { MetadataRoute } from "next";
import { LOCALES, PAGE_IDS, pagePath } from "@/constants/routes";
import { absoluteUrl, languageAlternates, sharePhoto } from "@/lib/seo";

/** Every page in both languages */
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGE_IDS.flatMap((page) =>
    LOCALES.map((locale) => ({
      url: absoluteUrl(pagePath(locale, page)),
      images: [sharePhoto(page)],
      alternates: {
        languages: Object.fromEntries(
          Object.entries(languageAlternates(page)).map(([language, path]) => [language, absoluteUrl(path)]),
        ),
      },
    })),
  );
}
