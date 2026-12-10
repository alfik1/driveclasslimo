import Icon from "@/components/common/Icon";
import { getContent } from "@/constants/content";
import type { Locale } from "@/constants/routes";

/** Six reasons to choose Drive Class Limo. */
export default function WhyUs({ locale }: { locale: Locale }) {
  const { why } = getContent(locale).home;

  return (
    <section className="why">
      <div className="container">
        <header className="home-head home-head-center">
          <p className="home-eyebrow">{why.eyebrow}</p>
          <h2 className="display home-title">{why.title}</h2>
          <p className="home-lead">{why.text}</p>
        </header>

        <ul className="why-grid">
          {why.items.map((item) => (
            <li key={item.title}>
              <span className="why-icon">
                <Icon name={item.icon} size={28} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
