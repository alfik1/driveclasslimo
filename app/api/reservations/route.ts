import { after } from "next/server";
import common from "@/constants/content/en/common";
import { CONTACT } from "@/constants/site";
import { validateReservation } from "@/lib/reservation";
import { isZohoAnalyticsConfigured, recordZohoReservation } from "@/lib/zoho-analytics";

export const maxDuration = 60;

const MAX_BYTES = 8192;
const reply = (status: number, error: string, fields?: string[]) =>
  Response.json({ error, ...(fields ? { fields } : {}) }, { status });

/** Sends a reservation request to the business; acceptance is not booking confirmation. */
export async function POST(request: Request) {
  // Next.js can normalize request.url to localhost. Use the incoming Host for
  // the public origin, retaining the protocol resolved by the framework/proxy.
  const expectedOrigin = `${new URL(request.url).protocol}//${request.headers.get("host")}`;
  if (request.headers.get("origin") !== expectedOrigin || request.headers.get("sec-fetch-site") === "cross-site") {
    return reply(403, "forbidden");
  }
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return reply(415, "unsupported_media_type");
  }
  if (Number(request.headers.get("content-length")) > MAX_BYTES) return reply(413, "payload_too_large");

  let input: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) return reply(400, "invalid_request", ["form"]);
    const decoder = new TextDecoder();
    let body = "";
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BYTES) {
        await reader.cancel();
        return reply(413, "payload_too_large");
      }
      body += decoder.decode(value, { stream: true });
    }
    input = JSON.parse(body + decoder.decode());
  } catch {
    return reply(400, "invalid_request", ["form"]);
  }
  if (input && typeof input === "object" && "website" in input && input.website) return reply(403, "forbidden");
  const validation = validateReservation(input);
  if (!validation.ok) return reply(400, "invalid_request", validation.fields);
  const requestId = (input as Record<string, unknown>).requestId;
  if (typeof requestId !== "string" || !/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i.test(requestId)) {
    return reply(400, "invalid_request", ["requestId"]);
  }
  const channel = (input as Record<string, unknown>).channel ?? "email";
  if (channel !== "email" && channel !== "whatsapp") return reply(400, "invalid_request", ["channel"]);
  const syncAnalytics = () => {
    if (isZohoAnalyticsConfigured()) after(() => recordZohoReservation(validation.data, requestId, channel));
  };
  if (channel === "whatsapp") {
    syncAnalytics();
    return Response.json({ ok: true });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RESEND_FROM_EMAIL?.trim();
  if (!apiKey || !from) {
    console.error("Reservation email: RESEND_API_KEY or RESEND_FROM_EMAIL is missing.");
    return reply(503, "email_unavailable");
  }

  const booking = validation.data;
  // Deterministic content keeps retries compatible with Resend's idempotency checks.
  const text = [
    "New reservation request — Drive Class Limo",
    `Reference: ${requestId}`,
    ...(booking.phone ? [`Phone: ${booking.phone}`] : []),
    "",
    `Service: ${common.booking.trips[booking.tripType]}`,
    `Car: ${common.fleet.vehicles[booking.vehicleId].title}`,
    `Pickup location: ${booking.pickup}`,
    `Drop-off location: ${booking.dropoff}`,
    `Pickup date: ${booking.date}`,
    `Pickup time (local to pickup location): ${booking.time}`,
    `Passengers: ${booking.passengers}`,
    "",
    "Reservation enquiry only. Vehicle, availability and price still require confirmation.",
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `reservation/${requestId}`,
      },
      body: JSON.stringify({
        from,
        to: [CONTACT.email],
        subject: "New reservation request — Drive Class Limo",
        text,
      }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (!response.ok) {
      // Do not expose credentials, customer details or upstream error bodies.
      console.error(`Reservation email: Resend returned HTTP ${response.status}.`);
      return reply(502, "email_failed");
    }
    const data: unknown = await response.json();
    if (!data || typeof data !== "object" || !("id" in data) || typeof data.id !== "string" || !data.id) {
      return reply(502, "email_failed");
    }
    syncAnalytics();
    return Response.json({ ok: true });
  } catch (error) {
    const timedOut = error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError");
    console.error(`Reservation email: ${timedOut ? "provider timed out" : "provider request failed"}.`);
    return reply(timedOut ? 504 : 502, timedOut ? "email_timeout" : "email_failed");
  }
}
