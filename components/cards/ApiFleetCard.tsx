import ApiFleetGallery from "./ApiFleetGallery";
import Icon from "@/components/common/Icon";
import { fill, getContent } from "@/constants/content";
import type { Locale } from "@/constants/routes";
import { whatsappLink } from "@/lib/contact";
import type { ApiVehicle } from "@/lib/fleet-api";

/** A fleet card for a vehicle saved in the admin panel. Same design as FleetCard. */
export default function ApiFleetCard({ vehicle, locale }: { vehicle: ApiVehicle; locale: Locale }) {
  const { fleet, messages } = getContent(locale).common;
  const { title, text } = vehicle;

  return (
    <article className="fleet-card">
      <ApiFleetGallery
        photos={vehicle.photos}
        alt={fill(fleet.imageAlt, { name: title })}
        labels={vehicle.photos.map((_, index) => fill(fleet.showPhoto, { number: index + 1, name: title }))}
      />
      <div className="fleet-card-body">
        <h3 className="display fleet-card-name">{title}</h3>
        <p className="fleet-card-text">{text}</p>
        <ul className="fleet-card-specs">
          <li>
            <Icon name="user" size={18} /> {fill(fleet.passengers, { count: vehicle.passengers })}
          </li>
          <li>
            <Icon name="bag" size={18} /> {fill(fleet.bags, { count: vehicle.bags })}
          </li>
        </ul>
        <a
          className="fleet-card-cta"
          href={whatsappLink(fill(messages.price, { name: title }))}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={fill(fleet.ctaLabel, { name: title })}
        >
          {fleet.cta}
        </a>
      </div>
    </article>
  );
}
