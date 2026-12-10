"use client";

import Image from "next/image";
import { useState } from "react";

type FleetGalleryProps = {
  photos: string[];
  alt: string;
  /** Button labels, one for each photo */
  labels: string[];
};

/** Large car photo with a row of small photos to choose from. */
export default function FleetGallery({ photos, alt, labels }: FleetGalleryProps) {
  const [active, setActive] = useState(0);
  const current = photos[active] ?? photos[0];

  return (
    <div className="fleet-gallery">
      <div className="fleet-card-media">
        {current && (
          <Image
            key={current}
            src={current}
            alt={alt}
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 340px"
            className="fleet-card-image"
          />
        )}
      </div>

      {photos.length > 1 && (
        <div className="fleet-gallery-thumbs">
          {photos.map((photo, index) => (
            <button
              key={photo}
              type="button"
              aria-label={labels[index]}
              aria-pressed={index === active}
              onClick={() => setActive(index)}
            >
              <Image src={photo} alt="" fill sizes="72px" className="fleet-card-image" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
