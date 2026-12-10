import ServiceCard from "@/components/cards/ServiceCard";
import { getContent } from "@/constants/content";
import { pagePath, type Locale } from "@/constants/routes";
import { resolvePhoto } from "@/lib/fleet-photos";

export default function MoreServices({ locale }: { locale: Locale }) {
  const { moreTitle, more } = getContent(locale).home;

  return (
    <section className="section more-services-more">
      <div className="container">
        <h2 className="display title more-services-title">{moreTitle}</h2>
        <div className="more-services-grid">
          {more.map(({ page, ...card }) => (
            <ServiceCard
              key={page}
              {...card}
              image={resolvePhoto(card.image)}
              href={pagePath(locale, page)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
