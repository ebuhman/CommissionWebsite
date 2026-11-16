# Contract Inventory

This is the complete contract inventory verified from the current repository, not a sample.

## HTTP routes

| Method | Path | Current behavior | Success | Known error behavior | Source |
|---|---|---|---|---|---|
| `POST` | `/api/commissions` | Accepts multipart form data with text fields `name`, `contact`, optional `details`, and files under field `image`. Multer is configured with `upload.array("image", 5)`. | `201` with `{ success: true, message: "Commission processed" }` when the service succeeds. | `400` for missing `name`/`contact`, file over 50 MiB, or non-image MIME type. `500` for service failure or controller exception. Multer errors are handled by the global error handler and become generic `500`. | `server/src/routes/commissionRoutes.js`, `server/src/controllers/commissionController.js` |

## Client routes

| Browser path | Rendered page | Source |
|---|---|---|
| `/` | Gallery | `client/main.js`, `client/pages/gallery.js` |
| `/about` | About | `client/main.js`, `client/pages/about.js` |
| `/commissions` | Commissions | `client/main.js`, `client/pages/commissions.js` |
| `/tos` | Terms of Service | `client/main.js`, `client/pages/TOS.js` |
| Any other path | Gallery fallback | `client/main.js` |

## Commission payload

- `name`: required non-empty client string; server checks truthiness only.
- `contact`: required non-empty client string; server checks truthiness only.
- `details`: optional client string, passed through to the service.
- `image`: zero or one file from the current client; server accepts up to five files under this field.
- Server file checks: each file must have a MIME type starting with `image/` and be no larger than 50 MiB.

## Response messages

Current success and failure messages are defined in `commissionController.js` and `commissionService.js`. Client code intentionally collapses any unsuccessful result into `There was an error with your submission.`

## Static asset contracts

- Client assets are referenced by paths such as `/client/assets/images/...` and `client/assets/images/...`; path consistency must be checked when changing assets.
- Uploaded files are exposed at `/uploads/<filename>` by `server/src/app.js`.
- Four stylesheets are loaded in order in `client/public/index.html`: `base.css`, `layout.css`, `components.css`, `pages.css`.

## Environment and external integrations

- `PORT` is read by `server/src/app.js`, defaulting to `3000`.
- `DISCORD_WEBHOOK` is referenced by `server/src/services/commissionService.js`, but no declaration or loading path is present in the verified repository. This is an unresolved runtime dependency, not a confirmed working environment variable.
- Google Fonts are loaded from `fonts.googleapis.com` in `client/public/index.html`.

## Required invariants

- The client field names and server destructuring must remain aligned.
- `POST /api/commissions` must not report success when the webhook operation fails.
- User-provided text must not be interpolated into HTML without safe text APIs.
- Terms of Service and pricing copy must not be changed as incidental UI cleanup.
