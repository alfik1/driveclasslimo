# Zoho setup for Drive Class Limo

The existing Next.js app supports SalesIQ live chat, PageSense tracking/goals and Zoho Analytics reservation reporting. Each integration is optional. Leave its settings empty to disable it, then configure Vercel and redeploy when your account is ready.

## Vercel environment variables

Go to the project's **Settings → Environment Variables**. Set Production, plus Preview only if you want preview deployments to use these accounts. Paste values without surrounding quotes. Set the variables before deploying/redeploying: both locale layouts are prerendered, so public script URLs and the WhatsApp-reporting flag are captured during the build.

| Variable | Value / source |
| --- | --- |
| `ZOHO_SALESIQ_WIDGET_URL` | The complete `src` from the current SalesIQ installation script, such as `https://salesiq.zohopublic.com/widget?wc=YOUR_PUBLIC_CODE` |
| `ZOHO_PAGESENSE_SCRIPT_URL` | The complete `src` from your PageSense tracking snippet, such as `https://cdn.pagesense.io/js/YOUR_PORTAL/YOUR_PROJECT.js` |
| `ZOHO_ANALYTICS_CLIENT_ID` | Self Client ID from Zoho API Console |
| `ZOHO_ANALYTICS_CLIENT_SECRET` | Self Client secret |
| `ZOHO_ANALYTICS_REFRESH_TOKEN` | Refresh token authorized for `ZohoAnalytics.data.create` |
| `ZOHO_ANALYTICS_ORG_ID` | Numeric Analytics organization ID |
| `ZOHO_ANALYTICS_WORKSPACE_ID` | Numeric destination workspace ID |
| `ZOHO_ANALYTICS_VIEW_ID` | Numeric destination table/view ID |
| `ZOHO_ANALYTICS_ACCOUNTS_URL` | Accounts origin matching your account region; defaults to `https://accounts.zoho.com` |
| `ZOHO_ANALYTICS_API_URL` | Analytics API origin matching that same region; defaults to `https://analyticsapi.zoho.com` |

Only the two public script URLs are sent to the browser. OAuth credentials are read exclusively in server-only modules; do not add `NEXT_PUBLIC_` prefixes. All six Analytics credentials/IDs must be present. Partial settings disable reporting. Invalid service origins or IDs also disable it without affecting booking.

| Account region | Accounts origin | Analytics API origin |
| --- | --- | --- |
| US | `https://accounts.zoho.com` | `https://analyticsapi.zoho.com` |
| Europe | `https://accounts.zoho.eu` | `https://analyticsapi.zoho.eu` |
| India | `https://accounts.zoho.in` | `https://analyticsapi.zoho.in` |
| Saudi Arabia | `https://accounts.zoho.sa` | `https://analyticsapi.zoho.sa` |

Use the region where your Zoho account is hosted, rather than choosing based on where the website's customers live. See [Zoho's region/server reference](https://www.zoho.com/analytics/api/v2/api-specification.html).

## SalesIQ

1. In SalesIQ, open **Settings → Brands → your brand → Installation → Website** (or the brand's Website channel in the newer interface).
2. Add your production website URLs to the allowed websites, including `driveclasslimo.com` and the Vercel domain if both are in use.
3. Copy only the full `src` URL from the current widget script, including `?wc=...`, into `ZOHO_SALESIQ_WIDGET_URL`. Do not paste the HTML tags or the initialization JavaScript. Older snippets that put `widgetcode` in a separate JavaScript object should be replaced with the current installation snippet.
4. Configure operators, availability, appearance and position in SalesIQ. Keep the launcher above the mobile action bar. Disable name, email and phone pre-chat fields to preserve the intended anonymous booking experience.

The app initializes `$zoho.salesiq` before loading the widget, loads it after hydration, and queues a bounded number of conversion events while it initializes. The shared layout includes it on English and Arabic pages. Missing, insecure or unsupported script URLs are ignored.

Reference: [Website channel and widget installation](https://help.zoho.com/portal/en/kb/salesiq-2-0/for-administrators/setup-brand/articles/setting-up-the-website-channel).

## PageSense

1. Create/select the project for your website. Open **Settings → Website → Tracking Code**.
2. Copy only the full script `src` URL into `ZOHO_PAGESENSE_SCRIPT_URL`. The app installs the asynchronous snippet in the shared document head and initializes its event queue.
3. Configure these Custom Event goals with the exact event names:
   - `reservation_email_submitted`
   - `reservation_whatsapp_handoff`
4. Include all pages on which the booking modal can be opened, including both languages. Use PageSense's project controls for any session recording, masking and privacy preferences. The app's custom events contain event names only; no reservation fields or identifiers are attached to them.
5. Redeploy, visit the site and use PageSense's installation verification. If necessary, inspect Network requests for your project key.

PageSense goals measure conversions according to PageSense's own visitor/goal counting rules. They are not a substitute for the reservation table's request records.

References: [Tracking snippet installation](https://help.zoho.com/portal/en/kb/pagesense/install-the-snippet/articles/manually-install-the-snippet-on-your-website), [Custom Event goals](https://help.zoho.com/portal/en/kb/pagesense/setup-goals/articles/create-custom-event-goals).

## Analytics: create the reservation table

Create/select a workspace and a table called **Reservation Requests**. The table needs these exact column names:

| Column | Type |
| --- | --- |
| Request ID | Plain Text |
| Event | Plain Text |
| Channel | Plain Text |
| Service | Plain Text |
| Vehicle | Plain Text |
| Pickup Location | Plain Text |
| Drop-off Location | Plain Text |
| Pickup Date | Date, `yyyy-MM-dd` |
| Pickup Time | Plain Text, 24-hour `HH:mm` |
| Passengers | Positive Number |

You can create the table by importing [the sample JSON](./zoho-reservation-table.example.json), then remove its example row. Copy the organization ID from Analytics organization settings. The workspace/table IDs can be obtained from the table's URL (`.../workspaces/<workspace-id>/view/<view-id>`) or the metadata APIs. Store the numeric IDs in the variables above.

`email_submitted` means Resend accepted the reservation email. `whatsapp_handoff` means a valid trip was handed to the WhatsApp link; it does not prove a message was sent. Neither event means the ride is confirmed. Booking includes an optional phone number for email/WhatsApp follow-up. The Analytics table remains limited to trip fields and excludes that phone number. The app does not collect a name or customer email.

The server imports one JSON row using `updateadd`, matching on **Request ID**, so a retry of the same request updates its existing row rather than appending another. Keep that column intact. New/edited details or a new page session can create a new request ID. This reporting path is best effort; it is not a booking database or durable delivery queue.

Reference: [Zoho import and updateadd contract](https://www.zoho.com/analytics/api/v2/bulk-api/import-data/existing-table.html).

## Analytics: OAuth credentials

1. Open the [Zoho API Console](https://api-console.zoho.com/) for the same region as the Analytics account. Create a **Self Client** and copy its Client ID and Client Secret.
2. In **Generate Code**, use scope **`ZohoAnalytics.data.create`**. Choose a code lifetime and generate the grant code.
3. Before it expires, POST to `<your-accounts-origin>/oauth/v2/token` using form fields `grant_type=authorization_code`, `client_id`, `client_secret` and `code`. Self Client does not need a redirect URI.
4. Save the returned `refresh_token` in `ZOHO_ANALYTICS_REFRESH_TOKEN` and the other credentials in their corresponding variables.
5. Confirm that this Zoho account can import data into the destination table. Redeploy after saving the Vercel variables.

The app obtains and caches short-lived access tokens on the server, combines simultaneous refreshes within an instance, refreshes again after an explicit 401, and never puts tokens into query strings or browser code. Keep keys and refresh tokens out of chat messages and Git. `.env.example` has empty placeholders for all Zoho settings; use `.env.local` for local development and restart the server after changes.

References: [OAuth registration](https://www.zoho.com/analytics/api/v2/authentication/reg-new-client.html), [grant-to-token exchange](https://www.zoho.com/analytics/api/v2/authentication/generating-token.html), [refreshing tokens](https://www.zoho.com/analytics/api/v2/authentication/refresh-token.html).

## Analytics: website and chat reports

In SalesIQ, open **Settings → Developers → Integrations → Zoho Analytics**. Connect the chosen organization/workspace, select the needed modules (including Visits, Events and Conversations if required), and configure synchronization. This is an account-level authorization the owner completes in Zoho, separate from setting Vercel variables. PageSense retains its own analytics, heatmaps and goal reports; the site does not claim to export every PageSense report into Analytics.

Reference: [SalesIQ-to-Analytics integration](https://help.zoho.com/portal/en/kb/salesiq-2-0/integration-guides/zoho-apps/articles/zoho-analytics-26-9-2020).

## Verification and failures

Run `npm run build`, `npm run check:zoho` and `npm run check:reservations`. The HTTP checks use local simulations of Resend, Zoho Accounts and Analytics, with fake credentials and external traffic blocked. They do not send real messages or write to a real Zoho account. SDK checks exercise missing/blocked SDKs, queued events and URL validation.

After configuring real accounts and redeploying, check that each script loads once, both language pages work, custom goals receive events, the SalesIQ connector syncs, and the private reservation table receives the appropriate row. The actual account, plan permissions, DNS/browser blocking and live provider behavior still require this account-level verification.

Analytics work runs using Next.js `after` and has bounded provider timeouts. A Zoho failure does not delay or undo an accepted email or prevent opening WhatsApp. Failed syncs log `Zoho Analytics: reservation sync failed (<request-id>)` without credentials or trip values. Check Vercel logs, the region pair, table columns, user permissions and quota. There is no automatic durable retry queue or historic backfill.
