import Image from "next/image";
import Button from "@/components/common/Button";
import Carousel from "@/components/common/Carousel";
import { SLIDE_DELAY } from "@/constants/carousel";
import { getContent } from "@/constants/content";
import { pagePath, type Locale } from "@/constants/routes";
import { resolvePhoto } from "@/lib/fleet-photos";

/** Full-width slider: a different car photo, heading, text and link on each slide. */
export default function Showcase({ locale }: { locale: Locale }) {
  const { slider, carousel } = getContent(locale).home;

  return (
    <Carousel
      className="showcase"
      controlsClassName="container"
      label={slider.label}
      controls={carousel}
      delay={SLIDE_DELAY.showcase}
    >
      {slider.slides.map((slide) => (
        <article key={slide.title} className="showcase-slide">
          <Image
            src={resolvePhoto(slide.image)}
            alt={slide.imageAlt}
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="low"
            className="showcase-image"
          />
          <h2 className="showcase-title">{slide.title}</h2>
          <p className="showcase-by">{slide.by}</p>
          <p className="showcase-text">{slide.text}</p>
          <Button href={pagePath(locale, slide.page)} variant="outline-light">
            {slide.cta}
          </Button>
        </article>
      ))}
    </Carousel>
  );
}
