# Contract Inventory

This is the complete contract inventory verified from the current repository, not a sample.

## HTTP routes

| Method | Path | Current behavior | Success | Known error behavior | Source |
|---|---|---|---|---|---|
| `POST` | `/api/commissions` | Accepts multipart form data with text fields `name`, `contact`, optional `details`, and up to five files under repeated field `image`. Each file is at most 5 MiB. Files are held in memory, forwarded to Discord, and not retained or publicly served. | `201` with `{ success: true, message: "Commission processed" }` only after Discord and Notion succeed. | `400` for missing `name`/`contact`, more than five files, a file over 5 MiB, or MIME types other than PNG/JPEG/WebP. Oversize files return `{ success: false, message: "Each image must be 5 MiB or smaller" }`. `502` for required Discord/Notion failure. `500` for unexpected controller failure. | `server/src/routes/commissionRoutes.js`, `server/src/app.js`, `server/src/controllers/commissionController.js`, `server/src/services/commissionService.js` |
| `GET` | `/healthz` | Returns a lightweight process health response for local and Render probes; it does not contact Discord or Notion. | `200` with `{ status: "ok" }` while the Node process is serving requests. | Standard Express failure behavior if the process cannot serve the request. | `server/src/app.js`, `render.yaml` |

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
- Server file checks: each file must declare exactly `image/png`, `image/jpeg`, or `image/webp` and be no larger than 5 MiB; uploads use in-memory storage and are not retained.

## Response messages

Current success and failure messages are defined in `commissionController.js` and `commissionService.js`. Client code intentionally collapses any unsuccessful result into `There was an error with your submission.`

## Static asset contracts

- Client assets are referenced by paths such as `/client/assets/images/...` and `client/assets/images/...`; path consistency must be checked when changing assets.
- Uploaded files are not exposed at `/uploads`; Discord receives temporary in-memory attachments.
- The gallery inventory includes the ten added WebP screenshots in `client/assets/images/Gallery/`, listed by `client/public/index.html` and `client/data/galleryData.js`.
- The large gallery displays at most 20 images per page and provides accessible Previous/Next controls. The static and dynamic gallery paths share `client/js/components/GalleryPagination.js`; the static page initializes it from `client/public/index.html`, and the dynamic page initializes it from `client/pages/gallery.js` after mounting the grid.
- Clicking or keyboard-activating a large-gallery image opens the shared accessible image modal. The modal preserves aspect ratio, has no description content, and closes with Escape, its top-right close button, or backdrop activation. Sources: `client/js/components/GalleryModal.js`, `client/public/index.html`, `client/pages/gallery.js`, and the scoped rules in `client/css/pages.css`.
- Four stylesheets are loaded in order in `client/public/index.html`: `base.css`, `layout.css`, `components.css`, `pages.css`.
- Gallery thumbnails are served from `client/assets/images/Gallery/optimized/thumbs/` and use `loading="lazy"` plus `decoding="async"`; modal full-size images are served from `client/assets/images/Gallery/optimized/full/` through `data-full-src`. The original gallery source files remain in the repository as conversion inputs and are not used by the gallery grid after optimization. Sources: `client/public/index.html`, `client/data/galleryData.js`, `client/js/components/GalleryGrid.js`, and `client/js/components/GalleryModal.js`.

### About bio

Current behavior: the About page displays the user-provided Maccaoiato/Hannah biography in both the static document and dynamic page implementation, using paragraph text nodes without changing the existing layout, links, or styling. Sources: `client/public/about.html` and `client/pages/about.js`.

Intended behavior: keep the biography synchronized across those two implementations when the About copy changes. Blast radius: About page content only; no backend route, payload, or integration behavior changes. Verified by source inspection and the static-page smoke check for `/about`.

## Gallery inventory change

The ten user-provided WebP screenshots were copied into `client/assets/images/Gallery/` and added to both the static gallery document and gallery data source. This affects only gallery content and asset delivery; routes, layout, styling, and backend behavior are unchanged. Verified by checking all ten files exist and by `git diff --check` on 2026-11-16.

## Environment and external integrations

- `PORT` is read by `server/src/app.js`, defaulting to `3000`.
- The server listens on `0.0.0.0` and uses `PORT`, defaulting to `3000`; Render uses `GET /healthz` as its health check.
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
