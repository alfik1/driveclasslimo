import { getContent } from "@/constants/content";
import type { Locale } from "@/constants/routes";

/** Four short facts in large gold numbers. */
export default function Stats({ locale }: { locale: Locale }) {
  const { stats } = getContent(locale).home;

  return (
    <section className="stats" aria-label={getContent(locale).common.tagline}>
      <ul className="container stats-grid">
        {stats.map((stat) => (
          <li key={stat.label}>
            <span className="stats-value">{stat.value}</span>
            <span className="stats-label">{stat.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
