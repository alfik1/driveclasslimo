import ReviewsCarousel from "./ReviewsCarousel";
import { SLIDE_DELAY } from "@/constants/carousel";
import { getContent } from "@/constants/content";
import type { Locale } from "@/constants/routes";
import { REVIEWS } from "@/constants/reviews";

/** Guest reviews that scroll by themselves. Hidden when constants/reviews.ts is empty. */
export default function Reviews({ locale }: { locale: Locale }) {
  const { reviews, carousel } = getContent(locale).home;
  if (REVIEWS.length === 0) return null;

  return (
    <section className="reviews">
      <div className="container">
        <header className="home-head home-head-center">
          <p className="home-eyebrow">{reviews.eyebrow}</p>
          <h2 className="display home-title">{reviews.title}</h2>
          <p className="home-lead">{reviews.text}</p>
        </header>
        <ReviewsCarousel
          label={reviews.label}
          ratingLabel={reviews.rating}
          controls={carousel}
          delay={SLIDE_DELAY.reviews}
          items={REVIEWS.map((review) => ({
            text: review.text[locale],
            name: review.name,
            role: review.role[locale],
            rating: review.rating,
          }))}
        />
      </div>
    </section>
  );
}
