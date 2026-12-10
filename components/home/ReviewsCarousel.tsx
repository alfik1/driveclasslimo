"use client";

import Icon from "@/components/common/Icon";
import type { CarouselLabels } from "@/constants/content/types";
import { useSlider } from "@/lib/use-slider";

type Item = { text: string; name: string; role: string; rating: number };

type ReviewsCarouselProps = {
  items: Item[];
  label: string;
  /** "{rating}" is replaced with the number of stars */
  ratingLabel: string;
  controls: CarouselLabels;
  delay: number;
};

/** Reviews in a row: the active one is large, the others are blurred beside it. Moves by itself. */
export default function ReviewsCarousel({ items, label, ratingLabel, controls, delay }: ReviewsCarouselProps) {
  const total = items.length;
  const { active, setActive, move, swipe, focus } = useSlider(total, delay);

  // Distance of each review from the active one, the shortest way around the circle
  const position = (index: number) => {
    let distance = index - active;
    if (distance > total / 2) distance -= total;
    if (distance < -total / 2) distance += total;
    return distance;
  };

  return (
    <div className="reviews-slider" role="group" aria-roledescription="carousel" aria-label={label} {...swipe} {...focus}>
      <div className="reviews-stage">
        {items.map((item, index) => {
          const distance = position(index);
          return (
            <figure
              key={index}
              className="review-card"
              style={{ "--pos": distance, "--abs": Math.abs(distance) } as React.CSSProperties}
              data-far={Math.abs(distance) > 2 || undefined}
              data-active={distance === 0 || undefined}
              aria-hidden={distance !== 0}
            >
              <div className="review-stars" role="img" aria-label={ratingLabel.replace("{rating}", String(item.rating))}>
                {Array.from({ length: item.rating }, (_, star) => (
                  <Icon key={star} name="star" size={20} />
                ))}
              </div>
              <blockquote>{item.text}</blockquote>
              <figcaption>
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </figcaption>
            </figure>
          );
        })}

        <button type="button" className="reviews-arrow reviews-prev" aria-label={controls.previous} onClick={() => move(-1)}>
          <Icon name="arrowLeft" />
        </button>
        <button type="button" className="reviews-arrow reviews-next" aria-label={controls.next} onClick={() => move(1)}>
          <Icon name="arrowRight" />
        </button>
      </div>

      <div className="reviews-dots">
        {items.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={controls.show.replace("{number}", String(index + 1))}
            aria-current={index === active}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </div>
  );
}
