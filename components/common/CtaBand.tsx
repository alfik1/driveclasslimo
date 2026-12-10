import Button from "./Button";
import { getContent } from "@/constants/content";
import { pagePath, type Locale } from "@/constants/routes";
import { telLink } from "@/lib/contact";

export default function CtaBand({ locale }: { locale: Locale }) {
  const { cta } = getContent(locale).common;

  return (
    <section className="cta-band">
      <div className="container cta-band-inner">
        <div>
          <h2 className="display title">{cta.title}</h2>
          <p className="cta-band-text">{cta.text}</p>
        </div>
        <div className="cta-band-actions">
          <Button href={pagePath(locale, "booking")} variant="gold">
            {cta.primary}
          </Button>
          <Button href={telLink} variant="outline-light">
            {cta.secondary}
          </Button>
        </div>
      </div>
    </section>
  );
}
