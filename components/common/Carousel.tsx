"use client";

import { Children, useEffect, useRef, useState, type FocusEvent, type ReactNode, type TouchEvent } from "react";
import Icon from "@/components/common/Icon";
import type { CarouselLabels } from "@/constants/content/types";

type CarouselProps = {
  children: ReactNode;
  /** Name of the slider for screen readers */
  label: string;
  controls: CarouselLabels;
  /** Milliseconds between two slides */
  delay: number;
  className: string;
  controlsClassName?: string;
};

/**
 * Slider that scrolls by itself. Every slide stays in the HTML, so search
 * engines can read all of the text.
 */
export default function Carousel({
  children,
  label,
  controls,
  delay,
  className,
  controlsClassName = "",
}: CarouselProps) {
  const slides = Children.toArray(children);
  const total = slides.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef(0);

  const move = (step: number) => setActive((index) => (index + step + total) % total);

  // Auto scroll. The timer restarts after every change, so a click gets the full time too.
  useEffect(() => {
    if (paused || total < 2) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive((index) => (index + 1) % total);
    }, delay);
    return () => window.clearInterval(timer);
  }, [active, paused, delay, total]);

  // Waits while somebody is using the slider with the keyboard
  const onFocus = (event: FocusEvent) => {
    if (event.target.matches(":focus-visible")) setPaused(true);
  };
  const onBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
  };

  // Swipe on phones
  const onTouchStart = (event: TouchEvent) => {
    touchStart.current = event.touches[0].clientX;
  };
  const onTouchEnd = (event: TouchEvent<HTMLElement>) => {
    const distance = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(distance) < 50) return;
    const rightToLeft = event.currentTarget.closest('[dir="rtl"]') !== null;
    move(distance < 0 !== rightToLeft ? 1 : -1);
  };

  return (
    <section
      className={`carousel ${className}`}
      aria-roledescription="carousel"
      aria-label={label}
      onFocus={onFocus}
      onBlur={onBlur}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="carousel-slides" aria-live={paused ? "polite" : "off"}>
        {slides.map((slide, index) => (
          <div
            key={index}
            className="carousel-slide"
            data-state={index === active ? "active" : index === (active - 1 + total) % total ? "before" : "after"}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} / ${total}`}
            inert={index !== active}
          >
            {slide}
          </div>
        ))}
      </div>

      <div className={`carousel-controls ${controlsClassName}`}>
        <div className="carousel-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={controls.show.replace("{number}", String(index + 1))}
              aria-current={index === active}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
        <div className="carousel-arrows">
          <button type="button" aria-label={controls.previous} onClick={() => move(-1)}>
            <Icon name="arrowLeft" />
          </button>
          <button type="button" aria-label={controls.next} onClick={() => move(1)}>
            <Icon name="arrowRight" />
          </button>
        </div>
      </div>
    </section>
  );
}
