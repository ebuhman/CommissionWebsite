# Architecture (Verified Current State)

## System shape

- `client/` contains a browser-rendered vanilla JavaScript ES-module application.
- `server/` contains a Node.js Express application whose entry point is `server/src/app.js`.
- The server statically serves `client/`, mounts API routes at `/api`, and falls back HTML GET requests to `client/public/index.html`.
- Commission images are held in memory for the request, forwarded to Discord, and are not persisted or served from a public upload directory.
- Express serves prebuilt HTML documents: `/` -> `client/public/index.html`, `/about` -> `about.html`, `/commissions` -> `commissions.html`, and `/tos` -> `tos.html`. Unknown HTML paths fall back to the static gallery document.

## Request flow

`client/public/commissions.html` -> `client/js/commission-form.js` -> `commissionApi.js` -> `POST /api/commissions` -> Multer memory upload handling -> `commissionController.js` validation -> `commissionService.js` -> Discord attachments and Notion database page.

The service retrieves the live Notion database's data-source schema on the first submission, caches the validated schema until process restart, and omits blank Notion properties. The contact string is written to the compatible Rich Text commissioner property exposed by the live schema.

## Trust boundaries

- Browser input is untrusted.
- Multipart files are untrusted even when the browser uses an exact `accept` list.
- The server-to-Discord webhook and Notion API are external integrations and can fail or be unavailable.
- Uploaded files are not retained by this service; Discord receives temporary in-memory attachments.

## Verified implementation paths

- Server composition and error mapping: `server/src/app.js`
- API route and multipart limits: `server/src/routes/commissionRoutes.js`
- Request validation and response handling: `server/src/controllers/commissionController.js`
- Discord and Notion integrations: `server/src/services/commissionService.js`
- Client routing: `client/main.js`
- Commission UI: `client/pages/commissions.js`, `client/js/components/CommissionForm.js`
- Client API transport: `client/services/commissionApi.js`
- Static page documents: `client/public/index.html`, `client/public/about.html`, `client/public/commissions.html`, `client/public/tos.html`
- Static commission form enhancement: `client/js/commission-form.js`

## Operational limitation

Discord and Notion writes are not atomic. The service records redacted provider outcomes, returns failure when either provider fails, does not retry automatically, and requires manual reconciliation by inspecting the successful provider and creating or correcting the missing record.

## Verification note

This document reflects the implementation paths above and the agreed commission contract. It must be rechecked when integration ordering, storage, schema caching, or provider recovery behavior changes.
