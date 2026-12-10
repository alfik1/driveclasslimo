import { ADMIN_API_URL } from "@/constants/admin";
import type { Locale } from "@/constants/routes";

export type ApiVehicle = {
  id: number;
  title: string;
  text: string;
  passengers: number;
  bags: number;
  /** Photo addresses such as /uploads/fleet/ab12.jpg (first one is the main photo) */
  photos: string[];
};

/**
 * The fleet saved in the admin panel, in the page language.
 * Returns null when the API cannot be reached, so the page can show the built-in fleet instead.
 * Read fresh on every visit, so a change in the admin shows at once.
 */
export async function getApiFleet(locale: Locale): Promise<ApiVehicle[] | null> {
  try {
    const response = await fetch(`${ADMIN_API_URL}/api/fleet?lang=${locale}`, { cache: "no-store" });
    if (!response.ok) return null;
    const data = (await response.json()) as { vehicles: ApiVehicle[] };
    return data.vehicles;
  } catch {
    return null;
  }
}
