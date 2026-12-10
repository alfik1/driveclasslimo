import { getContent } from "@/constants/content";
import type { Locale } from "@/constants/routes";

export default function RateBanner({ locale }: { locale: Locale }) {
  const { title, text } = getContent(locale).home;

  return (
    <section className="rate-banner">
      <div className="container">
        <h1 className="display rate-banner-title">{title}</h1>
        <p className="rate-banner-text">{text}</p>
      </div>
    </section>
  );
}
