import BookButton from "@/components/booking/BookButton";
import Icon from "@/components/common/Icon";
import { getContent } from "@/constants/content";
import { pagePath, type Locale } from "@/constants/routes";

/** Five booking steps on a gold timeline. */
export default function Process({ locale }: { locale: Locale }) {
  const { process } = getContent(locale).home;

  return (
    <section className="process">
      <div className="container">
        <header className="home-head home-head-center">
          <p className="home-eyebrow">{process.eyebrow}</p>
          <h2 className="display home-title">{process.title}</h2>
          <p className="home-lead">{process.text}</p>
        </header>

        <ol className="process-steps">
          {process.steps.map((step, index) => (
            <li key={step.title}>
              <span className="process-icon">
                <Icon name={step.icon} size={30} />
              </span>
              <span className="process-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="home-center">
          <BookButton href={pagePath(locale, "booking")} className="meet-cta">
            <Icon name="car" size={20} />
            {process.cta}
          </BookButton>
        </div>
      </div>
    </section>
  );
}
