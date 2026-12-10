import PromoCard from "@/components/cards/PromoCard";
import Carousel from "@/components/common/Carousel";
import { SLIDE_DELAY } from "@/constants/carousel";
import { getContent } from "@/constants/content";
import type { Locale } from "@/constants/routes";
import { resolvePhoto } from "@/lib/fleet-photos";

export default function Offers({ locale }: { locale: Locale }) {
  const { featured, promos, carousel } = getContent(locale).home;

  return (
    <section className="offers">
      <div className="container offers-grid">
        <div className="offers-full">
          <Carousel className="gcc-slider" label={featured.label} controls={carousel} delay={SLIDE_DELAY.gcc}>
            {featured.slides.map((slide, index) => (
              <PromoCard
                key={slide.page}
                promo={{ ...slide, image: resolvePhoto(slide.image) }}
                locale={locale}
                // The first slide is a wide banner; on the car slides the photo sits beside the text
                variant={index === 0 ? "featured" : "side"}
              />
            ))}
          </Carousel>
        </div>
        {promos.map((promo) => (
          <PromoCard key={promo.page} promo={{ ...promo, image: resolvePhoto(promo.image) }} locale={locale} />
        ))}
      </div>
    </section>
  );
}
