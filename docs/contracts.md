# Contract Inventory

This is the complete contract inventory verified from the current repository, not a sample.

## HTTP routes

| Method | Path | Current behavior | Success | Known error behavior | Source |
|---|---|---|---|---|---|
| `POST` | `/api/commissions` | Accepts multipart form data with text fields `name`, `contact`, optional `details`, and up to five files under repeated field `image`. Files are held in memory, forwarded to Discord, and not retained or publicly served. | `201` with `{ success: true, message: "Commission processed" }` only after Discord and Notion succeed. | `400` for missing `name`/`contact`, more than five files, files over 50 MiB, or MIME types other than PNG/JPEG/WebP. `502` for required Discord/Notion failure. `500` for unexpected controller failure. | `server/src/routes/commissionRoutes.js`, `server/src/controllers/commissionController.js`, `server/src/services/commissionService.js` |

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
- Server file checks: each file must declare exactly `image/png`, `image/jpeg`, or `image/webp` and be no larger than 50 MiB; uploads use in-memory storage and are not retained.

## Response messages

Current success and failure messages are defined in `commissionController.js` and `commissionService.js`. Client code intentionally collapses any unsuccessful result into `There was an error with your submission.`

## Static asset contracts

- Client assets are referenced by paths such as `/client/assets/images/...` and `client/assets/images/...`; path consistency must be checked when changing assets.
- Uploaded files are not exposed at `/uploads`; Discord receives temporary in-memory attachments.
- The gallery inventory includes the ten added WebP screenshots in `client/assets/images/Gallery/`, listed by `client/public/index.html` and `client/data/galleryData.js`.
- Four stylesheets are loaded in order in `client/public/index.html`: `base.css`, `layout.css`, `components.css`, `pages.css`.
- The Terms of Service content panel uses the visible `TOS` tag; its implementation sources are `client/public/tos.html` and `client/pages/TOS.js`.

## Gallery inventory change

The ten user-provided WebP screenshots were copied into `client/assets/images/Gallery/` and added to both the static gallery document and gallery data source. This affects only gallery content and asset delivery; routes, layout, styling, and backend behavior are unchanged. Verified by checking all ten files exist and by `git diff --check` on 2026-11-16.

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
