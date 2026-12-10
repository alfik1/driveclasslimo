# Zoho integrations implementation plan

**Goal:** Add optional SalesIQ live chat, PageSense tracking and server-side Zoho Analytics reservation reporting to the existing Next.js app. The user will configure Vercel environment variables later.

**Design:** Load account-specific SalesIQ and PageSense script URLs once in the shared English/Arabic layout. Keep OAuth credentials exclusively in a server-only Analytics module. Record email submissions only after Resend accepts them, and WhatsApp handoffs as distinct events. Use Next.js `after` so Analytics cannot block customer-facing responses. Match imports on Request ID using Zoho's updateadd import API for safe repeat submissions. There is no durable queue; report delivery remains best effort and failures are logged without sensitive details.

**Tech stack:** Existing Next.js 16, React, TypeScript, native fetch, next/script and next/server after; no new runtime dependencies.

## Requirements and boundaries

- No name, phone or customer email fields. No identifying reservation data in browser tracking events.
- Missing configuration disables the relevant integration. Invalid URLs or partial Analytics settings fail closed without breaking reservations.
- Preserve existing Resend behavior, validations and WhatsApp popup handling, including HTTP LAN previews.
- Keep provider regions configurable through complete account-specific URLs; never publish OAuth secrets in scripts or HTML.
- Analytics table columns: Request ID, Event, Channel, Service, Vehicle, Pickup Location, Drop-off Location, Pickup Date, Pickup Time, Passengers.
- Native SalesIQ-to-Analytics reports require the owner to enable Zoho's built-in connector. Site code cannot authorize that account connection without the owner's Zoho session.

## Tasks

- [x] Add repeatable HTTP checks for WhatsApp handoffs, successful Analytics imports, OAuth failures, import failures, deduplication configuration and credentials disabled. The new handoff check failed before implementation because it sent an email.
- [x] Implement the optional server-only OAuth client and updateadd import. Extend POST /api/reservations with optional channel (default email) and after-response syncing.
- [x] Add optional scripts to the shared layout and anonymous PageSense/SalesIQ conversion events. Record valid WhatsApp handoffs without delaying or blocking WhatsApp.
- [x] Document exact Vercel variables, account setup, table schema/sample JSON, scope, native connector and verification steps.
- [x] Verify build/TypeScript, 26 simulated provider checks, isolated SDK checks, configured English/Arabic HTML script placement and secret isolation, and independent review. All passed. Live widget/account verification awaits real credentials. Preserve all earlier local work.

## Review focus

- No success or Analytics write when Resend rejects an email.
- No Resend email when channel is WhatsApp.
- Zoho failures cannot change a successful email into a failed reservation.
- OAuth tokens never appear in HTML, browser JS, URLs or logs.
- Retry imports match Request ID rather than append duplicate rows.
- SDK load order is deterministic; tracking failures cannot interrupt booking.
