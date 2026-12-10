# Reservation email implementation plan

**Goal:** Send reservation requests to info@driveclasslimo.com through Resend when the visitor chooses email.

**Design:** Keep the existing three-step reservation form and WhatsApp handoff. Send trip details only: service, car, pickup, drop-off, date, time and passenger count. The user explicitly excludes name, phone and customer email fields. POST structured details to a server route, validate them there, and send a plain-text reservation email through the Resend HTTPS API. The API key and sender are server environment variables. A successful submission means Resend accepted the request; vehicle and price still need staff confirmation.

**Approaches:** The existing mailto handoff depends on the visitor sending an email. Google Forms would need a form and field mapping. The user selected Resend automatic email delivery and requested implementation and setup instructions.

**Tech stack:** Existing Next.js 16 / React / TypeScript; native server fetch, with no email SDK required.

## Tasks

- [x] Save the API contract and a repeatable local HTTP check. The initial check failed with 404 before the route existed.
- [x] Implement POST /api/reservations: bounded JSON input, fixed recipient, validated service/car/capacity/date/time, same-origin and honeypot checks, provider timeout, generic failures, stable idempotency key on retries. Never accept a recipient or message body from the browser. Discard unrequested personal fields.
- [x] Update the shared form and English/Arabic text: sending/error/success feedback, preserve values on failure, block repeated submissions while pending, retain WhatsApp handoff and the existing trip-only fields.
- [x] Add .env.example and setup guide for Resend DNS verification, a sending-only API key, local environment variables, Vercel environment variables and redeployment.
- [x] Verify local HTTP behavior against a simulated Resend service, including success, validation, rejection, timeout and missing configuration. Production build and TypeScript passed. Browser verified validation and retained trip fields after missing-configuration failure. Saved Postman requests passed 4/4 assertions.

## Review focus

- Provider failure must not produce a success message or clear the customer's details.
- Retries with the same reservation must use the same idempotency key and payload.
- Customer values must not control the recipient, sender, subject or email HTML. Personal fields must never be included in the outbound email.
- Arabic submissions must follow the same behavior as English submissions.
- Existing mailbox MX records must remain intact during sender verification.

## Boundaries

No database, Google Form, automatic booking confirmation or customer receipt is added. Real sending requires the owner's Resend account, DNS verification and API key. Local provider simulation cannot prove inbox delivery. Public deployment should use Vercel Firewall rate limiting for this endpoint; origin/honeypot checks are basic abuse controls, not a distributed rate limiter.
