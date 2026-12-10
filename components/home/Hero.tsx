import HeroVideo from "./HeroVideo";
import BookButton from "@/components/booking/BookButton";
import Icon from "@/components/common/Icon";
import { getContent } from "@/constants/content";
import { HERO_VIDEO } from "@/constants/images";
import { pagePath, type Locale } from "@/constants/routes";

/** Video with a short luxury message and the button that opens the booking panel. */
export default function Hero({ locale }: { locale: Locale }) {
  const { heroAlt, hero } = getContent(locale).home;

  return (
    <section className="hero">
      <HeroVideo src={HERO_VIDEO} label={heroAlt} />
      <div className="container hero-copy">
        <p className="hero-eyebrow">{hero.eyebrow}</p>
        <p className="display hero-title">{hero.title}</p>
        <p className="hero-text">{hero.text}</p>
        <BookButton href={pagePath(locale, "booking")} className="hero-book">
          <Icon name="car" size={22} />
          <span>{hero.cta}</span>
          <Icon name="arrowRight" size={20} className="hero-book-arrow" />
        </BookButton>
        <p className="hero-note">{hero.note}</p>
      </div>
    </section>
  );
}
