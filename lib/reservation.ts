import { TRIP_TYPES, type TripTypeId } from "@/constants/booking";
import { FLEET, type VehicleId } from "@/constants/fleet";

export type Reservation = {
  tripType: TripTypeId;
  vehicleId: VehicleId;
  phone: string;
  pickup: string;
  dropoff: string;
  date: string;
  time: string;
  passengers: number;
};

/** Booking dates use the business's time zone, independent of the browser/server. */
export const reservationToday = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Riyadh", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

/** Shared client/server validation; the server always validates independently. */
export function validateReservation(input: unknown):
  | { ok: true; data: Reservation }
  | { ok: false; fields: string[] } {
  if (!input || typeof input !== "object" || Array.isArray(input)) return { ok: false, fields: ["form"] };
  const source = input as Record<string, unknown>;
  const fields = new Set<string>();
  function text(key: string, max: number, required = true) {
    const value = typeof source[key] === "string" ? source[key].trim() : "";
    // Keep all customer text on one line; reject control characters and header injection.
    if ((required && !value) || value.length > max || /[\u0000-\u001f\u007f]/u.test(value) || (source[key] !== undefined && typeof source[key] !== "string")) fields.add(key);
    return value;
  }
  const tripType = text("tripType", 30) as TripTypeId;
  const vehicleId = text("vehicleId", 30) as VehicleId;
  const phone = text("phone", 40, false)
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0));
  const pickup = text("pickup", 250);
  const dropoff = text("dropoff", 250);
  const date = text("date", 10);
  const time = text("time", 5);
  const passengers = source.passengers;

  if (!TRIP_TYPES.some((trip) => trip.id === tripType)) fields.add("tripType");
  const vehicle = FLEET.find((item) => item.id === vehicleId);
  if (!vehicle) fields.add("vehicleId");
  const phoneDigits = phone.replace(/\D/g, "");
  if (phone && (!/^\+?[\d\s().-]+$/.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15)) fields.add("phone");
  const parsedDate = new Date(`${date}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date || date < reservationToday()) fields.add("date");
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) fields.add("time");
  if (typeof passengers !== "number" || !Number.isInteger(passengers) || passengers < 1 || passengers > (vehicle?.passengers ?? 0)) fields.add("passengers");

  if (fields.size) return { ok: false, fields: [...fields] };
  return { ok: true, data: { tripType, vehicleId, phone, pickup, dropoff, date, time, passengers: passengers as number } };
}
