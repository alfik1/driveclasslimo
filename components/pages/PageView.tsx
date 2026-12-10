import BookingView from "./BookingView";
import ContactView from "./ContactView";
import FaqView from "./FaqView";
import FleetView from "./FleetView";
import LandingView from "./LandingView";
import { isLanding } from "@/constants/landing";
import type { Locale, PageId } from "@/constants/routes";

/** Picks the layout for an inner page. */
export default function PageView({ locale, page }: { locale: Locale; page: Exclude<PageId, "home"> }) {
  if (isLanding(page)) return <LandingView locale={locale} page={page} />;
  if (page === "fleet") return <FleetView locale={locale} />;
  if (page === "booking") return <BookingView locale={locale} />;
  if (page === "faq") return <FaqView locale={locale} />;
  return <ContactView locale={locale} />;
}
