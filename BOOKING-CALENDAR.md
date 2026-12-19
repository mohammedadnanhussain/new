# Connect Google Calendar to AS Scale bookings

The site uses the AS Scale booking calendar to check availability, create events, and invite visitors. Visitors book on `/book-a-call` with their name, email address, and phone or WhatsApp number.

## First-time setup or reconnection

1. In the existing Google Cloud project, enable the **Google Calendar API** and open **Google Auth Platform → Clients**. Use the existing **Desktop app** OAuth client or create one if needed. For an external consent screen, set the app to **In production** before creating the long-lived connection. An external app in Testing gets a seven-day refresh token for Calendar access. [Enable the API](https://developers.google.com/workspace/calendar/api/quickstart/nodejs) · [Desktop OAuth](https://developers.google.com/identity/protocols/oauth2/native-app) · [Token expiration](https://developers.google.com/identity/protocols/oauth2#expiration)
2. In Google Calendar, open the **AS Scale booking calendar → Settings and sharing → Integrate calendar** and copy the **Calendar ID**. In the project’s `.env.local`, set `GOOGLE_CALENDAR_ID`, `GOOGLE_OAUTH_CLIENT_ID`, and `GOOGLE_OAUTH_CLIENT_SECRET`.
3. Run `npm run booking:authorize`. Open the localhost address printed in the terminal, sign in as the Google account that owns the booking calendar, and approve Calendar access. The helper verifies availability and event write access, then saves `GOOGLE_OAUTH_REFRESH_TOKEN` directly in `.env.local`.
4. Run `npm run booking:authorize -- --check` to verify the saved credentials. Restart the local development server and open [the booking page](http://127.0.0.1:3000/book-a-call). A month should show only dates with open 15-minute slots.
5. In production, set the same four variables in the Hostinger Node.js app’s **Environment variables**, then save and deploy. Keep credentials in `.env.local` and the hosting environment. [Hostinger environment variables](https://www.hostinger.com/support/how-to-edit-or-add-environment-variables-after-deployment/)

## Verify a live booking

Place a busy event on the booking calendar and confirm the overlapping times disappear. Then book a different time using an email inbox you control. Verify the event on the AS Scale booking calendar and the invitation in the test inbox. The owner notification includes the contact number. The number is also saved as private metadata on the booking calendar’s event copy.

If Google reports `invalid_grant`, repeat the authorization step and update the saved refresh token where the app runs.
