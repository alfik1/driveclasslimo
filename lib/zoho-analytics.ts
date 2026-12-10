import "server-only";
import common from "@/constants/content/en/common";
import type { Reservation } from "@/lib/reservation";
import { zohoServerOrigin } from "@/lib/zoho-config";

type Channel = "email" | "whatsapp";
type Config = { clientId: string; clientSecret: string; refreshToken: string; orgId: string; workspaceId: string; viewId: string; accounts: string; api: string };

function configuration(): Config | undefined {
  const clientId = process.env.ZOHO_ANALYTICS_CLIENT_ID?.trim();
  const clientSecret = process.env.ZOHO_ANALYTICS_CLIENT_SECRET?.trim();
  const refreshToken = process.env.ZOHO_ANALYTICS_REFRESH_TOKEN?.trim();
  const orgId = process.env.ZOHO_ANALYTICS_ORG_ID?.trim();
  const workspaceId = process.env.ZOHO_ANALYTICS_WORKSPACE_ID?.trim();
  const viewId = process.env.ZOHO_ANALYTICS_VIEW_ID?.trim();
  if (!clientId || !clientSecret || !refreshToken || !orgId || !workspaceId || !viewId) return undefined;
  if (![orgId, workspaceId, viewId].every((id) => /^\d+$/.test(id))) throw new Error("Invalid Zoho IDs");
  const accounts = zohoServerOrigin(process.env.ZOHO_ANALYTICS_ACCOUNTS_URL?.trim() || "https://accounts.zoho.com", "accounts");
  const api = zohoServerOrigin(process.env.ZOHO_ANALYTICS_API_URL?.trim() || "https://analyticsapi.zoho.com", "analyticsapi");
  if (new URL(accounts).hostname.slice("accounts.".length) !== new URL(api).hostname.slice("analyticsapi.".length)) throw new Error("Zoho regions do not match");
  return { clientId, clientSecret, refreshToken, orgId, workspaceId, viewId, accounts, api };
}

export function isZohoAnalyticsConfigured() {
  try { return Boolean(configuration()); } catch { return false; }
}

// Cache a short-lived token per server instance, coalescing simultaneous refreshes.
let cached: { key: string; token: string; expiresAt: number } | undefined;
let refreshing: { key: string; promise: Promise<string> } | undefined;
async function accessToken(config: Config) {
  const key = [config.accounts, config.clientId, config.clientSecret, config.refreshToken].join("\0");
  if (cached?.key === key && cached.expiresAt > Date.now()) return cached.token;
  if (refreshing?.key === key) return refreshing.promise;
  const promise = (async () => {
    const response = await fetch(`${config.accounts}/oauth/v2/token`, {
      method: "POST",
      body: new URLSearchParams({ grant_type: "refresh_token", client_id: config.clientId, client_secret: config.clientSecret, refresh_token: config.refreshToken }),
      signal: AbortSignal.timeout(5_000), redirect: "error", cache: "no-store",
    });
    const data = await response.json();
    if (!response.ok || typeof data.access_token !== "string" || !data.access_token) throw new Error("Zoho token request failed");
    const seconds = Number(data.expires_in ?? 3600);
    cached = { key, token: data.access_token, expiresAt: Date.now() + (Number.isFinite(seconds) ? Math.max(0, Math.min(seconds, 3600) - 60) : 0) * 1000 };
    return cached.token;
  })();
  refreshing = { key, promise };
  try { return await promise; } finally { if (refreshing?.promise === promise) refreshing = undefined; }
}

/** Optional best-effort report sync. Never changes the reservation/email result. */
export async function recordZohoReservation(booking: Reservation, requestId: string, channel: Channel) {
  try {
    const config = configuration();
    if (!config) return;
    const row = {
      "Request ID": requestId,
      Event: channel === "email" ? "email_submitted" : "whatsapp_handoff",
      Channel: channel,
      Service: common.booking.trips[booking.tripType],
      Vehicle: common.fleet.vehicles[booking.vehicleId].title,
      "Pickup Location": booking.pickup,
      "Drop-off Location": booking.dropoff,
      "Pickup Date": booking.date,
      "Pickup Time": booking.time,
      Passengers: booking.passengers,
    };
    const url = new URL(`${config.api}/restapi/v2/workspaces/${config.workspaceId}/views/${config.viewId}/data`);
    url.searchParams.set("CONFIG", JSON.stringify({ importType: "updateadd", fileType: "json", autoIdentify: false, retainColumnNames: true, matchingColumns: ["Request ID"], onError: "abort", columnDateFormat: { "Pickup Date": "yyyy-MM-dd" } }));
    async function importRow(token: string) {
      const form = new FormData();
      form.set("FILE", new Blob([JSON.stringify([row])], { type: "application/json" }), "reservation.json");
      return fetch(url, {
        method: "POST", body: form,
        headers: { Authorization: `Zoho-oauthtoken ${token}`, "ZANALYTICS-ORGID": config!.orgId },
        signal: AbortSignal.timeout(8_000), redirect: "error", cache: "no-store",
      });
    }
    const token = await accessToken(config);
    let response = await importRow(token);
    if (response.status === 401) {
      if (cached?.token === token) cached = undefined;
      response = await importRow(await accessToken(config));
    }
    const data = await response.json();
    if (!response.ok || data.status !== "success" || Number(data.data?.importSummary?.successRowCount) !== 1) throw new Error("Zoho import failed");
  } catch {
    // Provider errors can contain tokens or customer trip data. Do not log them.
    console.error(`Zoho Analytics: reservation sync failed (${requestId}). Check credentials, table schema, quota and region.`);
  }
}
