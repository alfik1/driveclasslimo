import { Suspense } from "react";
import ApiFleetCard from "./ApiFleetCard";
import FleetCard from "./FleetCard";
import { FLEET } from "@/constants/fleet";
import type { Locale } from "@/constants/routes";
import { getApiFleet } from "@/lib/fleet-api";

/** Fleet list: the cars saved in the admin panel. If none are saved (or the API is off), the built-in fleet is shown. */
async function Cards({ locale }: { locale: Locale }) {
  const vehicles = await getApiFleet(locale);

  return (
    <ul className="fleet-grid">
      {vehicles && vehicles.length > 0
        ? vehicles.map((vehicle) => (
            <li key={vehicle.id}>
              <ApiFleetCard vehicle={vehicle} locale={locale} />
            </li>
          ))
        : FLEET.map((vehicle) => (
            <li key={vehicle.id}>
              <FleetCard vehicle={vehicle} locale={locale} />
            </li>
          ))}
    </ul>
  );
}

export default function FleetGrid({ locale }: { locale: Locale }) {
  return (
    <Suspense fallback={<ul className="fleet-grid" aria-busy="true" />}>
      <Cards locale={locale} />
    </Suspense>
  );
}
