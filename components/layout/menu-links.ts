/** Builds the header links and the full-screen menu in the page language. */
import type { IconName } from "@/components/common/Icon";
import { getContent } from "@/constants/content";
import { BLOG_TEXT, blogPath } from "@/constants/blog";
import { HEADER_PAGES, MENU_GROUPS } from "@/constants/navigation";
import { SHARE_PHOTOS } from "@/constants/images";
import { pagePath, type PageId, type Locale } from "@/constants/routes";
import { telLink, whatsappLink } from "@/lib/contact";
import { resolvePhoto } from "@/lib/fleet-photos";

/** `page` is set for page links; the menu shows that page's photo when the link is hovered */
export type MenuLink = { label: string; href: string; icon: IconName; page?: PageId };
export type HeaderLink = { label: string; href: string };

export function getMenu(locale: Locale) {
  const { header, nav, groups, booking, messages } = getContent(locale).common;
  const call: MenuLink = { label: header.callUs, href: telLink, icon: "phone" };
  const myBooking: MenuLink = {
    label: header.myBooking,
    href: whatsappLink(booking.manageMessage),
    icon: "car",
  };
  const pageLink = (page: PageId, icon: IconName): MenuLink => ({
    label: nav[page],
    href: pagePath(locale, page),
    icon,
    page,
  });

  const blog: MenuLink = { label: BLOG_TEXT[locale].crumb, href: blogPath(locale), icon: "star" };

  return {
    primary: HEADER_PAGES.map((page): HeaderLink => ({ label: header.primary[page], href: pagePath(locale, page) })),
    reserveHref: pagePath(locale, "booking"),
    // Photo of every page, shown beside the menu
    images: Object.fromEntries(
      Object.entries(SHARE_PHOTOS).map(([page, photo]) => [page, resolvePhoto(photo)]),
    ) as Record<PageId, string>,
    // The first group is the quick actions, the last one is the main pages
    groups: [
      {
        title: header.quickGroup,
        links: [
          { label: header.bookRide, href: pagePath(locale, "booking"), icon: "calendar" } as MenuLink,
          { label: header.whatsapp, href: whatsappLink(messages.hello), icon: "whatsapp" } as MenuLink,
          call,
          myBooking,
        ],
      },
      ...MENU_GROUPS.map((group) => ({
        title: groups[group.id],
        links: [
          ...group.links.map(({ page, icon }) => pageLink(page, icon)),
          // The blog link goes at the end of the company group
          ...(group.id === "company" ? [blog] : []),
        ],
      })),
    ],
  };
}
