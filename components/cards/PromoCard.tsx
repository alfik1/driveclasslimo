import Image from "next/image";
import Button from "@/components/common/Button";
import PlateTag from "@/components/common/PlateTag";
import type { Promo } from "@/constants/content/types";
import { pagePath, type Locale } from "@/constants/routes";

/** "featured" and "side" are the large cards inside the GCC slider */
type PromoCardProps = { promo: Promo; locale: Locale; variant?: "default" | "featured" | "side" };

const IMAGE_SIZES = {
  default: "(max-width: 767px) 100vw, 610px",
  featured: "(max-width: 1240px) 100vw, 1240px",
  side: "(max-width: 899px) 100vw, 1000px",
} as const;

export default function PromoCard({ promo, locale, variant = "default" }: PromoCardProps) {
  const inSlider = variant !== "default";

  return (
    <article className={`promo-card promo-card-${variant}`}>
      <div className="promo-card-media">
        <Image
          src={promo.image}
          alt={promo.imageAlt}
          fill
          sizes={IMAGE_SIZES[variant]}
          loading={inSlider ? "eager" : "lazy"}
          fetchPriority={inSlider ? "low" : "auto"}
          className="promo-card-image"
        />
      </div>
      <div className="promo-card-content">
        <PlateTag top={promo.plateTop} main={promo.plateMain} />
        <h2 className="display promo-card-title">{promo.title}</h2>
        <p className="promo-card-text">{promo.text}</p>
        <Button href={pagePath(locale, promo.page)} variant="outline-light">
          {promo.cta}
        </Button>
      </div>
    </article>
  );
}
