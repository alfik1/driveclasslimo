"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";

/**
 * Index of the active slide that moves forward by itself.
 * The timer restarts after every change, so a click also gets the full time.
 */
export function useSlider(total: number, delay: number) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef(0);

  useEffect(() => {
    if (paused || total < 2) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive((index) => (index + 1) % total);
    }, delay);
    return () => window.clearInterval(timer);
  }, [active, paused, delay, total]);

  const move = (step: number) => setActive((index) => (index + step + total) % total);

  // Swipe on phones. Works the same in left-to-right and right-to-left pages.
  const swipe = {
    onTouchStart: (event: TouchEvent) => {
      touchStart.current = event.touches[0].clientX;
    },
    onTouchEnd: (event: TouchEvent<HTMLElement>) => {
      const distance = event.changedTouches[0].clientX - touchStart.current;
      if (Math.abs(distance) < 50) return;
      const rightToLeft = event.currentTarget.closest('[dir="rtl"]') !== null;
      move(distance < 0 !== rightToLeft ? 1 : -1);
    },
  };

  // Waits while somebody uses the slider with the keyboard
  const focus = {
    onFocus: (event: React.FocusEvent) => {
      if (event.target.matches(":focus-visible")) setPaused(true);
    },
    onBlur: (event: React.FocusEvent<HTMLElement>) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
    },
  };

  return { active, setActive, move, swipe, focus };
}
