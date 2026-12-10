"use client";

import Image from "next/image";
import Icon from "@/components/common/Icon";
import type { CarouselLabels } from "@/constants/content/types";
import { useSlider } from "@/lib/use-slider";

type MeetGalleryProps = {
  photos: string[];
  /** "{number}" is replaced with the photo number */
  imageAlt: string;
  label: string;
  controls: CarouselLabels;
  badge: string;
  delay: number;
};

/** Photo slider with a slow zoom, a progress line and arrows. Changes photo by itself. */
export default function MeetGallery({ photos, imageAlt, label, controls, badge, delay }: MeetGalleryProps) {
  const total = photos.length;
  const { active, setActive, move, swipe, focus } = useSlider(total, delay);

  return (
    <div
      className="meet-gallery"
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      {...swipe}
      {...focus}
    >
      <div className="meet-frame">
        {photos.map((photo, index) => (
          <Image
            key={photo}
            src={photo}
            alt={imageAlt.replace("{number}", String(index + 1))}
            fill
            sizes="(max-width: 1023px) 92vw, 560px"
            priority={index === 0}
            className="meet-photo"
            data-active={index === active || undefined}
          />
        ))}
        <span className="meet-badge">{badge}</span>
        {/* Fills in the time one photo stays on screen */}
        <span key={active} className="meet-progress" style={{ animationDuration: `${delay}ms` }} aria-hidden="true" />
      </div>

      <div className="meet-controls">
        <div className="meet-dots">
          {photos.map((photo, index) => (
            <button
              key={photo}
              type="button"
              aria-label={controls.show.replace("{number}", String(index + 1))}
              aria-current={index === active}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
        <div className="meet-arrows">
          <button type="button" aria-label={controls.previous} onClick={() => move(-1)}>
            <Icon name="arrowLeft" />
          </button>
          <button type="button" aria-label={controls.next} onClick={() => move(1)}>
            <Icon name="arrowRight" />
          </button>
        </div>
      </div>
    </div>
  );
}