import Link from "next/link";
import LocationTabs from "./LocationTabs";
import { getContent } from "@/constants/content";
import { pagePath, type Locale } from "@/constants/routes";

export default function LocationsSection({ locale }: { locale: Locale }) {
  const { locations } = getContent(locale).home;
  const groups = locations.groups.map((group) => ({
    ...group,
    items: group.items.map(({ label, page }) => ({ label, href: pagePath(locale, page) })),
  }));

  return (
    <section className="section">
      <div className="container locations-section-grid">
        <div>
          <h2 className="display title">{locations.title}</h2>
          <p className="locations-section-text">{locations.text}</p>
        </div>
        <div>
          <LocationTabs label={locations.tabsLabel} groups={groups} />
          <Link href={pagePath(locale, "gcc")} className="locations-section-link">
            {locations.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
