"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import Icon from "@/components/common/Icon";
import type { CarouselLabels } from "@/constants/content/types";

type Item = { title: string; text: string; href: string; image: string };

type OccasionStripProps = {
  items: Item[];
  label: string;
  controls: CarouselLabels;
  delay: number;
};

/** Row of photo cards that moves one card at a time, by itself, with arrows and dots. */
export default function OccasionStrip({ items, label, controls, delay }: OccasionStripProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const touchStart = useRef(0);
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(1);
  const [paused, setPaused] = useState(false);
  const [direction, setDirection] = useState(1);

  const last = Math.max(0, items.length - visible);

  // Measures the card width, so the strip fits every screen
  const measure = useCallback(() => {
    const cards = track.current?.children;
    const box = viewport.current;
    if (!cards || cards.length < 2 || !box) return;
    const first = cards[0] as HTMLElement;
    const second = cards[1] as HTMLElement;
    const width = Math.abs(second.offsetLeft - first.offsetLeft);
    setStep(width);
    setVisible(Math.max(1, Math.floor((box.clientWidth + 8) / width)));
    const rtl = getComputedStyle(box).direction === "rtl";
    setDirection(rtl ? -1 : 1);
  }, []);

  useEffect(() => {
    measure();
    const observer = new ResizeObserver(measure);
    if (viewport.current) observer.observe(viewport.current);
    return () => observer.disconnect();
  }, [measure]);

  // Moves one card every few seconds and starts again from the first card at the end
  useEffect(() => {
    if (paused || last === 0) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((current) => (current >= last ? 0 : current + 1));
    }, delay);
    return () => window.clearInterval(timer);
  }, [index, paused, delay, last]);

  const current = Math.min(index, last);
  const move = (amount: number) => setIndex(Math.min(Math.max(current + amount, 0), last));

  const onTouchStart = (event: TouchEvent) => {
    touchStart.current = event.touches[0].clientX;
  };
  const onTouchEnd = (event: TouchEvent) => {
    const distance = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(distance) < 50) return;
    move(distance < 0 !== (direction === -1) ? 1 : -1);
  };

  return (
    <div
      className="strip"
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onFocus={(event) => event.target.matches(":focus-visible") && setPaused(true)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="strip-viewport" ref={viewport}>
        <ul
          className="strip-track"
          ref={track}
          style={{ transform: `translateX(${-current * step * direction}px)` }}
        >
          {items.map((item) => (
            <li key={item.title} className="strip-card">
              <Link href={item.href}>
                <Image src={item.image} alt="" fill sizes="(max-width: 700px) 78vw, (max-width: 1100px) 44vw, 420px" />
                <span className="strip-shade" aria-hidden="true" />
                <span className="strip-body">
                  <span className="display strip-title">{item.title}</span>
                  <span className="strip-text">{item.text}</span>
                  <span className="strip-arrow" aria-hidden="true">
                    <Icon name="arrowRight" size={20} />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="strip-controls">
        <div className="strip-dots">
          {Array.from({ length: last + 1 }, (_, dot) => (
            <button
              key={dot}
              type="button"
              aria-label={controls.show.replace("{number}", String(dot + 1))}
              aria-current={dot === current}
              onClick={() => setIndex(dot)}
            />
          ))}
        </div>
        <div className="strip-arrows">
          <button type="button" aria-label={controls.previous} onClick={() => move(-1)} disabled={current === 0}>
            <Icon name="arrowLeft" />
          </button>
          <button type="button" aria-label={controls.next} onClick={() => move(1)} disabled={current === last}>
            <Icon name="arrowRight" />
          </button>
        </div>
      </div>
    </div>
  );
}
