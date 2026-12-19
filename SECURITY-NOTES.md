# API security, deployment and recovery

## Rate limiting

Contact and booking accept 10 requests per minute per client; availability
accepts 120. Rejections return 429 and Retry-After. Separate shared budgets
allow 60 validated contact submissions and 30 validated booking attempts per
minute. Invalid JSON/schema requests do not consume these outbound budgets.
POST endpoints also check supplied Origins, require JSON, cap bodies at 16 KiB
and validate field lengths. Origin checking is not bot authentication.

Default client identity is a random HttpOnly SameSite=Lax cookie (Secure in
production). It isolates ordinary visitors but bots can discard cookies. Before
public launch, configure gateway rate/bot protection. If the hosting proxy
overwrites x-real-ip or cf-connecting-ip and direct origin access is blocked,
set API_TRUSTED_IP_HEADER to that exact header. The app then uses the verified
IP instead of the cookie; missing/invalid identity returns 503. Do not enable
this setting until the proxy behavior and origin isolation have been verified.
Arbitrary X-Forwarded-For values are never used. Client identifiers are hashed
in the rate table; expired minute rows are removed during later checks.

## Storage and booking safety

Set API_STATE_DIR to an absolute private persistent directory outside the public
folder, shared by every app worker on ONE host. The default OS temporary path
is suitable for local tests, not a durable production reservation store.
state.sqlite stores rate counters and pending booking IDs/time ranges without
contact details. The directory/file use restrictive Unix permissions. SQLite
transactions contain only short local work; OS locks release on worker exit
and unfinished transactions roll back automatically. Never place this database
on an unsupported network filesystem or deploy multiple isolated copies.

Before calling Google, an atomic reservation prevents overlapping attempts
across workers. Successful creation releases it after Calendar confirms the
event. A pre-insert failure releases it, too. Each insert uses the persisted
reservation ID as the Google event ID, a 10-second timeout and no automatic retry.
If insertion times out or the worker crashes, only that time range remains
reserved and is excluded from availability; other slots stay available. This
conservative choice prevents a late Google response causing a double booking.
Expired reservations are removed when later bookings reserve a slot.

For a pending future reservation, inspect its ID/time range in state.sqlite and
look up that exact ID on the booking calendar. Do not delete a reservation while
an insertion may still be in progress. Once all relevant workers are stopped
and the Calendar outcome is established, an operator may clear the corresponding
reservation. There is no public recovery endpoint. External calendar writers
do not participate in these reservations, so simultaneous manual/external
calendar edits remain a limitation. Multi-host scaling needs shared transactional
reservations and a shared rate store.

For the first release of this change, stop all old app workers before starting
the new build: old file locks and SQLite reservations cannot coordinate.
Reconcile any old calendar-booking.lock before accepting bookings. Leave old
lock files alone until their Calendar outcome is known; new code ignores them.
Monitor sustained 429/503/502 responses and unresolved future reservations.

## Script policy and build

Middleware generates a fresh CSP nonce per document request and overwrites any
incoming nonce/policy headers. Next scripts, structured data and GTM receive
that nonce. Production scripts forbid unsafe-inline/unsafe-eval and use
strict-dynamic. Inline event handlers are blocked. Styles retain unsafe-inline
for the imported design, React and animations. Only the listed fonts, images,
analytics connections and GTM frames are allowed. New GTM tags may need explicit
connection/image policy updates; do not weaken the script policy to add a tag.
HSTS is sent only in production. HTML is dynamically rendered and no-store so
CDNs cannot reuse nonce-bearing documents; hashed JS/CSS assets remain cacheable.
This trades HTML caching for the per-request script policy.

better-sqlite3 is a native dependency. Run npm ci and the production build on
the hosting OS with Node 22 or newer (Node 24 matches local verification).
Do not upload Windows node_modules to Linux. The package declares Node >=22;
the legacy manual workflow remains disabled and now specifies Node 24.
Verify its binding loads in the deployed standalone server. The current local
artifact passed native-binding and API checks, TypeScript, production build and
dependency audit (zero known advisories).

## Local verification commands

Use a fresh API_STATE_DIR and isolated production server for API checks. The
API script intentionally exhausts test-client budgets with invalid requests.

```text
node --test scripts/check-api-state.cjs scripts/check-booking-security.cjs scripts/check-article-invitation.cjs
npx tsc --noEmit
npm run build
node scripts/check-production.mjs http://127.0.0.1:3105
node scripts/check-api-security.mjs http://127.0.0.1:3105
```

The production smoke script is read-only and can check HTTPS/CDN headers after
an authorized release. API rejection tests are restricted to localhost.

References: [Next.js CSP guide](https://nextjs.org/docs/app/guides/content-security-policy),
[SQLite transactions](https://www.sqlite.org/lang_transaction.html),
[better-sqlite3 API](https://github.com/WiseLibs/better-sqlite3/blob/master/docs/api.md).
