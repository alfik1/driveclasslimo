import MeetGallery from "./MeetGallery";
import BookButton from "@/components/booking/BookButton";
import Icon from "@/components/common/Icon";
import { SLIDE_DELAY } from "@/constants/carousel";
import { getContent } from "@/constants/content";
import { MEET_PHOTOS } from "@/constants/meet";
import { pagePath, type Locale } from "@/constants/routes";

/** The most important service of the home page: Meet & Greet, with a photo slider. */
export default function MeetGreet({ locale }: { locale: Locale }) {
  const { meet, carousel } = getContent(locale).home;

  return (
    <section className="meet" aria-labelledby="meet-title">
      <div className="container meet-grid">
        <div className="meet-copy">
          <p className="meet-eyebrow">
            <Icon name="star" size={18} />
            {meet.eyebrow}
          </p>
          <h2 id="meet-title" className="display meet-title">
            {meet.title}
          </h2>
          <p className="meet-text">{meet.text}</p>

          <h3 className="meet-list-title">{meet.itemsTitle}</h3>
          <ul className="meet-list">
            {meet.items.map((item) => (
              <li key={item.title}>
                <span className="meet-icon">
                  <Icon name={item.icon} size={22} />
                </span>
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </div>
              </li>
            ))}
          </ul>

          <div className="meet-actions">
            <BookButton href={pagePath(locale, "booking")} className="meet-cta">
              <Icon name="plane" size={20} />
              {meet.cta}
            </BookButton>
            <p className="meet-note">{meet.note}</p>
          </div>
        </div>

        <MeetGallery
          photos={MEET_PHOTOS}
          imageAlt={meet.imageAlt}
          label={meet.label}
          controls={carousel}
          badge="Meet & Greet"
          delay={SLIDE_DELAY.meet}
        />
      </div>
    </section>
  );
}
