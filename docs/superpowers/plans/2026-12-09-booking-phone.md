# Booking phone field

The user now requests a phone field on the reservation page. Add an optional telephone input to the existing shared booking details step in both languages. This preserves the earlier low-disclosure flow while letting customers provide a contact number. Validate when present, accepting 7–15 digits with common separators and an optional leading plus; normalize Arabic/Persian digits. Include it in reservation emails, WhatsApp messages and the live summary. Keep phone out of Analytics rows and browser tracking events. Name and email fields remain absent.

- [x] Extend the saved HTTP contract and regression checks; the initial phone-email assertion fails before implementation.
- [x] Extend shared validation, English/Arabic form text, the form and email message.
- [x] Update setup documentation without changing the Analytics table schema.
- [x] Verified production build, 28 simulated API checks, SDK checks and browser validation/live summary. No real email or Analytics writes were made.

Approach: extend the current shared form and request shape with optional `phone`; omission remains compatible with existing callers. A required phone would change the earlier privacy choice, so this implementation makes it optional.
