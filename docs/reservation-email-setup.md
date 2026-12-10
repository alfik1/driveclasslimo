# Reservation email setup with Resend

The reservation form's **Send reservation by email** button sends directly to **info@driveclasslimo.com** through the server. It sends service, car, pickup, drop-off, date, time, passenger count and an optional phone number. It does not ask for a name or customer email address. Phone numbers are included in reservation emails and WhatsApp messages when entered, but excluded from Analytics rows and browser tracking events.

This is a reservation request. Staff still confirm availability, the vehicle and the price. WhatsApp remains a separate handoff. Optional [Zoho Analytics reporting](./zoho-setup.md) can record accepted email requests and WhatsApp handoffs when configured. The site does not send customer confirmation emails.

## 1. Verify your sending domain

1. Create an account at [Resend](https://resend.com/signup).
2. Open [Domains](https://resend.com/domains), choose **Add domain**, and enter **driveclasslimo.com**. This matches the sender in `.env.example`.
3. Open your domain's DNS manager at the provider that hosts its nameservers. This may be your registrar, Cloudflare, Vercel or another host.
4. Copy the **sending** DNS records from Resend exactly: record type, name/host, value and any priority. Add all required DKIM and SPF/return-path records shown. Use the values generated for your account, rather than copying someone else's DNS values.
5. Preserve the existing root-domain MX records that deliver email to **info@driveclasslimo.com**. Any MX record Resend shows for a sending/return-path subdomain belongs at that specified subdomain. You do not need to enable Resend's **Receiving** feature for this integration.
6. Return to Resend and select **Verify DNS Records**. Wait until sending is verified. DNS propagation can take time; if verification remains pending, compare the host names and values in your DNS manager with the Resend dashboard. Some DNS managers append `driveclasslimo.com` automatically.

The website can stay hosted at `driveclasslimo.vercel.app`; the verified domain controls the email sender, not the website address. The destination mailbox **info@driveclasslimo.com** must already be able to receive mail.

If you choose to verify a sending subdomain instead, change `RESEND_FROM_EMAIL` to use that exact verified subdomain.

References: [Verified domains](https://resend.com/docs/dashboard/domains/introduction), [domain status and DNS records](https://resend.com/docs/dashboard/domains/manage-domains).

## 2. Create the API key

1. Open [Resend API Keys](https://resend.com/api-keys).
2. Create a key named **Drive Class Limo reservations**.
3. Select **Sending access** and restrict it to the verified domain if that option is available. Full account access is unnecessary.
4. Copy the key when it is created; you cannot view the complete value again later.
5. Store it as `RESEND_API_KEY` in the server environment. Do not put it into a component, a public variable, source control or a chat message.

Reference: [Manage API keys](https://resend.com/docs/dashboard/api-keys/introduction).

## 3. Configure Vercel and redeploy

Open the Drive Class Limo project in Vercel and go to **Settings → Environment Variables**. Add these variables for **Production**, and **Preview** if you want preview deployments to send real reservations too:

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | Your actual Resend API key starting with `re_` |
| `RESEND_FROM_EMAIL` | `Drive Class Limo <reservations@driveclasslimo.com>` |

Paste values into Vercel without surrounding quotation marks. The sender's domain must match a verified Resend domain. The recipient is fixed in `constants/site.ts` to `info@driveclasslimo.com`.

Deploy the code with these changes, or redeploy after saving the variables. Existing deployments do not pick up environment changes automatically. There are no SMTP username, password or port settings; this integration uses Resend's HTTPS API.

Reference: [Vercel environment variables](https://vercel.com/docs/environment-variables/managing-environment-variables).

## 4. Local development

Copy `.env.example` to `.env.local` in the project root, replace the placeholder key, and run `npm run dev`. Restart the development server after changing the file. `.env.local` is ignored by Git; `.env.example` contains placeholders only.

```dotenv
RESEND_API_KEY=re_your_actual_api_key
RESEND_FROM_EMAIL="Drive Class Limo <reservations@driveclasslimo.com>"
```

Never prefix either variable with `NEXT_PUBLIC_`; both values are only read by the server route.

## 5. Verify delivery

1. On the deployed website, open the reservation form, select service and car, then fill in trip details.
2. Choose **Send reservation by email**. A sending message should change to a submitted message. The trip details remain on screen if sending fails.
3. Check **info@driveclasslimo.com**, including spam, and the [Resend Emails dashboard](https://resend.com/emails). Submission success means Resend accepted the email; the dashboard shows its delivery status.
4. There is no customer email or Reply-To address. If a customer provides a phone number, staff can use it to follow up about the reservation.

For a sending failure, check Vercel function logs and Resend's dashboard. Common causes are a missing API key, an unverified sender domain, a key restricted to a different domain, or an exhausted sending quota. Test addresses on `resend.dev` have restrictions; use your verified domain for real reservations.

## Verification and API contract

Run `npm run build` then `npm run check:reservations`. The check launches the real production API with fake credentials and redirects Resend and Zoho traffic to local HTTP stand-ins. It covers trip-only submission, validation, discarded personal fields, fixed recipient/sender, same-origin and honeypot checks, consistent retry keys, success, provider rejection, malformed provider response, connection failure, timeout, missing credentials and optional Zoho reporting failures. It sends no real email or Analytics data and does not prove DNS verification or inbox delivery.

See [the saved request and response contract](./reservations-api.http). Resend retains idempotency keys for 24 hours; retries in the same form keep the same key and payload. Editing reservation details creates a new key. This does not deduplicate new submissions after a page reload.

Two saved Postman requests check invalid trips and cross-site rejection without sending email. With the local server running, use `postman collection run postman/collections/reservations --no-report-events`. These checks do not require a Resend key. For another local port, add `--env-var base_url=http://127.0.0.1:3001`.

For public traffic, configure an appropriate rate limit on `POST /api/reservations` in your hosting firewall. The origin, payload and honeypot checks are basic controls and do not prevent automated requests that imitate a browser.
