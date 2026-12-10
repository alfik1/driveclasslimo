"use client";

import { useEffect, useRef } from "react";

/** Silent looping video. Starts itself, and starts again if the browser paused it. */
export default function HeroVideo({ src, label }: { src: string; label: string }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    element.muted = true;
    element.play().catch(() => {});
  }, []);

  return (
    <video
      ref={video}
      className="hero-video"
      src={src}
      aria-label={label}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
    />
  );
}
