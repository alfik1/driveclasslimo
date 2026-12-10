/** Which pages appear in the menu and the footer. Their names are in constants/content. */
import type { IconName } from "@/components/common/Icon";
import type { PageId } from "./routes";

/** Pages in the middle of the header bar */
export const HEADER_PAGES = ["riyadh", "dammam", "gcc", "fleet"] as const;
export type HeaderPage = (typeof HEADER_PAGES)[number];

export type NavGroupId = "cities" | "services" | "gcc" | "company";

export const MENU_GROUPS: { id: NavGroupId; links: { page: PageId; icon: IconName }[] }[] = [
  {
    id: "cities",
    links: [
      { page: "riyadh", icon: "pin" },
      { page: "dammam", icon: "pin" },
      { page: "khobar", icon: "pin" },
    ],
  },
  {
    id: "services",
    links: [
      { page: "airport", icon: "plane" },
      { page: "corporate", icon: "briefcase" },
      { page: "vip", icon: "star" },
    ],
  },
  {
    id: "gcc",
    links: [
      { page: "gcc", icon: "route" },
      { page: "qatar", icon: "route" },
      { page: "bahrain", icon: "route" },
      { page: "uae", icon: "route" },
      { page: "kuwait", icon: "route" },
      { page: "oman", icon: "route" },
    ],
  },
  {
    id: "company",
    links: [
      { page: "home", icon: "check" },
      { page: "fleet", icon: "car" },
      { page: "booking", icon: "calendar" },
      { page: "faq", icon: "help" },
      { page: "contact", icon: "phone" },
    ],
  },
];

export const FOOTER_COLUMNS: { id: NavGroupId; pages: PageId[] }[] = [
  { id: "cities", pages: ["riyadh", "dammam", "khobar", "airport", "corporate", "vip"] },
  { id: "gcc", pages: ["gcc", "qatar", "bahrain", "uae", "kuwait", "oman"] },
  { id: "company", pages: ["home", "fleet", "booking", "faq", "contact"] },
];

export const FOOTER_BOTTOM: PageId[] = ["home", "riyadh", "dammam", "gcc", "fleet", "booking", "faq", "contact"];
