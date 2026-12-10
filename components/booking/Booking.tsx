import BookingForm from "./BookingForm";
import { getContent } from "@/constants/content";
import { FLEET } from "@/constants/fleet";
import type { Locale } from "@/constants/routes";
import { getCarPhotos } from "@/lib/fleet-photos";
import { isZohoAnalyticsConfigured } from "@/lib/zoho-analytics";

/** Gives the booking form its text, cars and first car photos in the page language. */
export default function Booking({ locale }: { locale: Locale }) {
  const { booking, fleet, places } = getContent(locale).common;
  const vehicles = FLEET.map(({ id, folder, passengers, bags }) => ({
    id,
    name: fleet.vehicles[id].title,
    photo: getCarPhotos(folder)[0] ?? null,
    passengers,
    bags,
  }));

  return (
    <BookingForm
      text={booking}
      vehicles={vehicles}
      places={places}
      passengersText={fleet.passengers}
      bagsText={fleet.bags}
      recordWhatsApp={isZohoAnalyticsConfigured()}
    />
  );
}
