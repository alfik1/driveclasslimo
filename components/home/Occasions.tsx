import OccasionStrip from "./OccasionStrip";
import { SLIDE_DELAY } from "@/constants/carousel";
import { getContent } from "@/constants/content";
import { pagePath, type Locale } from "@/constants/routes";
import { resolvePhoto } from "@/lib/fleet-photos";

/** "A chauffeur for every occasion": service cards that move by themselves. */
export default function Occasions({ locale }: { locale: Locale }) {
  const { occasions, carousel } = getContent(locale).home;

  return (
    <section className="occasions">
      <div className="container">
        <header className="home-head">
          <p className="home-eyebrow">{occasions.eyebrow}</p>
          <h2 className="display home-title">{occasions.title}</h2>
        </header>
        <OccasionStrip
          label={occasions.label}
          controls={carousel}
          delay={SLIDE_DELAY.occasions}
          items={occasions.items.map((item) => ({
            title: item.title,
            text: item.text,
            href: pagePath(locale, item.page),
            image: resolvePhoto(item.image),
          }))}
        />
      </div>
    </section>
  );
}
