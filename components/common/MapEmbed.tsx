import { fill, getContent } from "@/constants/content";
import type { Locale } from "@/constants/routes";
import { mapEmbedUrl, mapPageUrl } from "@/lib/contact";

export default function MapEmbed({ locale, place }: { locale: Locale; place: string }) {
  const { map } = getContent(locale).common;
  const title = fill(map.title, { place });

  return (
    <div className="map-embed">
      <iframe
        className="map-embed-frame"
        src={mapEmbedUrl(place, locale)}
        title={title}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <a className="map-embed-link" href={mapPageUrl(place)} target="_blank" rel="noopener noreferrer">
        {map.open}
      </a>
    </div>
  );
}
