import Icon from "@/components/common/Icon";
import { getContent } from "@/constants/content";
import type { Locale } from "@/constants/routes";

export default function Features({ locale }: { locale: Locale }) {
  const { features } = getContent(locale).home;

  return (
    <section className="section">
      <ul className="container features-grid">
        {features.map((feature) => (
          <li key={feature.label}>
            <p className="features-label">
              <span className="features-icon">
                <Icon name={feature.icon} size={34} />
              </span>
              {feature.label}
            </p>
            <h2 className="features-title">{feature.title}</h2>
          </li>
        ))}
      </ul>
    </section>
  );
}
