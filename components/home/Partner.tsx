import { PARTNER } from "@/constants/partner";
import type { Locale } from "@/constants/routes";

/** One line naming the partner, with a button that opens their website in a new tab. */
export default function Partner({ locale }: { locale: Locale }) {
  const text = PARTNER.text[locale === "ar" ? "ar" : "en"];

  return (
    <section className="partner" aria-label={text.label}>
      <div className="container partner-inner">
        <div>
          <p className="home-eyebrow">{text.label}</p>
          <p className="partner-line">{text.line}</p>
        </div>
        <a className="meet-cta" href={PARTNER.url} target="_blank" rel="noopener noreferrer">
          {text.button}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </a>
      </div>
    </section>
  );
}
