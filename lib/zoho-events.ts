"use client";

export type ReservationEvent = "reservation_email_submitted" | "reservation_whatsapp_handoff";
type SalesIQ = { ready?: () => void; visitor?: { customaction: (event: string) => void } };

declare global {
  interface Window {
    pagesense?: { push: (event: ["trackEvent", string]) => unknown };
    $zoho?: { salesiq?: SalesIQ };
  }
}

const pendingSalesIQ: ReservationEvent[] = [];

export function initializeSalesIQ() {
  window.$zoho ??= {};
  window.$zoho.salesiq ??= {};
  const salesiq = window.$zoho.salesiq;
  const previousReady = salesiq.ready;
  salesiq.ready = () => {
    try { previousReady?.(); } catch { /* A widget callback must not affect booking. */ }
    for (const event of pendingSalesIQ.splice(0)) {
      try { salesiq.visitor?.customaction(event); } catch { /* Best-effort tracking. */ }
    }
  };
}

/** Send event names only; never include routes, addresses or customer identifiers. */
export function trackReservationEvent(event: ReservationEvent) {
  try { window.pagesense?.push(["trackEvent", event]); } catch { /* A blocked SDK must not affect booking. */ }
  try {
    const salesiq = window.$zoho?.salesiq;
    if (salesiq?.visitor?.customaction) salesiq.visitor.customaction(event);
    else if (salesiq && pendingSalesIQ.length < 20) pendingSalesIQ.push(event);
  } catch { /* Best-effort tracking. */ }
}
