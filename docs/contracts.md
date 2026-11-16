# Contract Inventory

This is the complete contract inventory verified from the current repository, not a sample.

## HTTP routes

| Method | Path | Current behavior | Success | Known error behavior | Source |
|---|---|---|---|---|---|
| `POST` | `/api/commissions` | Accepts multipart form data with text fields `name`, `contact`, optional `details`, an optional hidden `website` honeypot field, and up to five files under repeated field `image`. A valid `Idempotency-Key` request header is required. Files are held in memory, forwarded to Discord, and not retained or publicly served. Accepted attempts are limited to three per trusted proxy-derived IP in a rolling 24-hour window; each normalized contact has a 10-minute submission lock and a 30-day lock after a fully successful submission. | `201` with `{ success: true, message: "Commission processed" }` only after Discord and Notion succeed. Reusing a completed idempotency key with the same request replays the stored response without contacting either provider. | `400` for missing `name`/`contact`, a missing or malformed `Idempotency-Key`, a populated honeypot, more than five files, files over 5 MiB, or MIME types other than PNG/JPEG/WebP. `409` for an idempotency key that is processing or reused with different request data. `429` for the IP attempt limit or contact locks; the IP-limit response includes `Retry-After`. `502` for required Discord/Notion failure, which is stored for idempotent replay. `500` for unexpected controller failure. | `server/src/routes/commissionRoutes.js`, `server/src/controllers/commissionController.js`, `server/src/services/submissionProtection.js`, `server/src/services/commissionService.js` |

## Client routes

| Browser path | Rendered page | Source |
|---|---|---|
| `/` | Gallery | `client/public/index.html`, `server/src/app.js` |
| `/about` | About | `client/public/about.html`, `server/src/app.js` |
| `/commissions` | Commissions | `client/public/commissions.html`, `server/src/app.js` |
| `/tos` | Terms of Service | `client/public/tos.html`, `server/src/app.js` |
| Any other HTML path | Gallery fallback | `client/public/index.html`, `server/src/app.js` |

## Commission payload

- `name`: required non-empty client string; server checks truthiness only.
- `contact`: required non-empty client string; server checks truthiness only.
- `details`: optional client string, passed through to the service.
- `image`: zero through five files from the client, appended as repeated multipart fields.
- `website`: hidden honeypot transport field. A non-empty value receives a generic `400` response and does not call Discord or Notion or consume the normal attempt quota.
- Server file checks: each file must declare exactly `image/png`, `image/jpeg`, or `image/webp` and be no larger than 5 MiB; uploads use in-memory storage and are not retained.
- `Idempotency-Key`: required request header matching the server's validated 16–128 character alphanumeric, underscore, or hyphen format. The frontend creates one key per logical submission and retains it for recoverable retries.

## Submission protection behavior

Current behavior is implemented in `server/src/services/submissionProtection.js`, with route placement in `server/src/routes/commissionRoutes.js` and request integration in `server/src/controllers/commissionController.js`:

- Required fields, the honeypot, file count, and declared MIME types are checked before an attempt is reserved. Invalid input and honeypot requests do not consume the IP attempt quota.
- A valid request reserves one attempt for the client IP reported by Express after its configured proxy trust. The quota is three accepted attempts in a rolling 24-hour window. Provider failures and unexpected failures after reservation count as attempts.
- Contact comparison uses Unicode normalization, trimming, collapsed internal whitespace, and lowercase. The submitted contact value sent to providers is unchanged.
- A normalized contact is locked for 10 minutes as soon as a valid request is reserved, including when a provider later fails. A fully successful request additionally locks that contact for 30 days.
- A key currently being processed returns `409`. A completed key with the same fingerprint replays its stored `201`, `502`, or `500` response without automatic provider retries. Reuse with different request data returns `409`.
- All protection state is process-local and in memory. It is reset by process restart, Render sleep, redeploy, or maintenance; this is an abuse-control deterrent rather than durable identity enforcement.

Intended future behavior is durable cross-instance enforcement; no persistent rate-limit or idempotency store is currently implemented.

## Response messages

Current success and failure messages are defined in `commissionController.js` and `commissionService.js`. Client code intentionally collapses any unsuccessful result into `There was an error with your submission.`

## Static asset contracts

- Client assets are referenced by paths such as `/client/assets/images/...` and `client/assets/images/...`; path consistency must be checked when changing assets.
- Uploaded files are not exposed at `/uploads`; Discord receives temporary in-memory attachments.
- Four stylesheets are loaded in order in `client/public/index.html`: `base.css`, `layout.css`, `components.css`, `pages.css`.

## Environment and external integrations

- `PORT` is read by `server/src/app.js`, defaulting to `3000`.
- `DISCORD_WEBHOOK`, `NOTION_API_KEY`, and `NOTION_DATABASE_ID` are loaded server-side from environment configuration by `server/src/services/commissionService.js`; secret values must remain in the ignored `server/.env` file or deployment environment.
- On the first submission, the service retrieves and validates the live Notion data-source schema, then caches the validated schema until process restart. It writes `Task name` = `New Commission`, `Status` = `Not started`, the live compatible Rich Text commissioner property = `contact`, and `Description` = `details`; blank properties are omitted.
- Google Fonts are loaded from `fonts.googleapis.com` in `client/public/index.html`.

## Required invariants

- The client field names and server destructuring must remain aligned.
- `POST /api/commissions` must not report success when the webhook operation fails.
- `POST /api/commissions` must not report success when either Discord or Notion fails.
- Partial provider success is recorded in redacted server diagnostics and returned as failure. Automatic retries are intentionally disabled; maintainers must inspect the provider that succeeded and manually create or reconcile the missing record.
- User-provided text must not be interpolated into HTML without safe text APIs.
- Terms of Service and pricing copy must not be changed as incidental UI cleanup.

## Change impact and verification

- Affected contracts: commission request headers and fields, upload size, `400`/`409`/`429`/`502` behavior, retry semantics, and user-visible rate-limit/duplicate messages.
- Blast radius: the active static commission form and `POST /api/commissions`; Discord and Notion payload formats are unchanged. Other pages and backend routes are unaffected.
- Verified against `server/src/routes/commissionRoutes.js`, `server/src/controllers/commissionController.js`, `server/src/services/submissionProtection.js`, `client/public/commissions.html`, `client/js/commission-form.js`, and `client/services/commissionApi.js` on 2026-11-16. Verification included JavaScript syntax checks, isolated protection behavior checks, and `git diff --check`; no automated test script exists.
