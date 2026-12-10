import BookButton from "@/components/booking/BookButton";
import Icon from "@/components/common/Icon";
import { getContent } from "@/constants/content";
import { pagePath, type Locale } from "@/constants/routes";
import { mailLink, whatsappLink } from "@/lib/contact";

/** Floating bottom dock shown on phones only: email, WhatsApp and the booking panel. */
export default function MobileActionBar({ locale }: { locale: Locale }) {
  const { mobileBar, messages } = getContent(locale).common;

  return (
    <nav className="mobile-action-bar" aria-label={mobileBar.label}>
      <a href={mailLink}>
        <Icon name="mail" size={20} /> {mobileBar.email}
      </a>
      <a href={whatsappLink(messages.hello)} target="_blank" rel="noopener noreferrer">
        <Icon name="whatsapp" size={20} /> {mobileBar.whatsapp}
      </a>
      <BookButton href={pagePath(locale, "booking")} className="mobile-action-bar-primary">
        <Icon name="car" size={20} /> {mobileBar.book}
      </BookButton>
    </nav>
  );
}
