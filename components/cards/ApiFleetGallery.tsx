"use client";

import { useState } from "react";
import { uploadUrl } from "@/constants/admin";

type Props = { photos: string[]; alt: string; labels: string[] };

const fill = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" } as const;

/** Same look as FleetGallery, for photos that come from the admin panel (the API address). */
export default function ApiFleetGallery({ photos, alt, labels }: Props) {
  const [active, setActive] = useState(0);
  const current = photos[active] ?? photos[0];

  return (
    <div className="fleet-gallery">
      <div className="fleet-card-media">
        {current && (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={current} src={uploadUrl(current)} alt={alt} className="fleet-card-image" style={fill} />
        )}
      </div>

      {photos.length > 1 && (
        <div className="fleet-gallery-thumbs">
          {photos.map((photo, index) => (
            <button key={photo} type="button" aria-label={labels[index]} aria-pressed={index === active} onClick={() => setActive(index)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={uploadUrl(photo)} alt="" className="fleet-card-image" style={fill} loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
