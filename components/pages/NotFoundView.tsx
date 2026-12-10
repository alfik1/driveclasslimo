import Button from "@/components/common/Button";
import PageHero from "@/components/common/PageHero";
import { getContent } from "@/constants/content";
import { pagePath, type Locale } from "@/constants/routes";

export default function NotFoundView({ locale }: { locale: Locale }) {
  const { notFound } = getContent(locale).common;

  return (
    <>
      <PageHero locale={locale} title={notFound.title} intro={notFound.intro} />
      <div className="container section">
        <Button href={pagePath(locale, "home")}>{notFound.cta}</Button>
      </div>
    </>
  );
}
