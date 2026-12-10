import type { Locale } from "@/constants/routes";

/** Blog page addresses and the fixed words on the blog pages. The posts themselves come from the API. */
export const blogPath = (locale: Locale, slug?: string) =>
  `${locale === "ar" ? "/ar" : ""}/blog${slug ? `/${slug}` : ""}`;

export const BLOG_TEXT = {
  en: {
    crumb: "Blog",
    readMore: "Read more",
    back: "Back to the blog",
    empty: "New articles are coming soon.",
    unavailable: "The blog is not available right now. Please try again later.",
    published: "Published",
    notFoundTitle: "Article not found",
    metaDescription: "Travel guides, news and tips from Drive Class Limo.",
  },
  ar: {
    crumb: "المدونة",
    readMore: "اقرأ المزيد",
    back: "العودة إلى المدونة",
    empty: "مقالات جديدة قريباً.",
    unavailable: "المدونة غير متاحة حالياً. يرجى المحاولة لاحقاً.",
    published: "تاريخ النشر",
    notFoundTitle: "المقال غير موجود",
    metaDescription: "أدلة السفر والأخبار والنصائح من درايف كلاس ليمو.",
  },
} as const;
