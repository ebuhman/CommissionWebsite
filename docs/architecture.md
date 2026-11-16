# Architecture (Verified Current State)

## System shape

- `client/` contains a browser-rendered vanilla JavaScript ES-module application.
- `server/` contains a Node.js Express application whose entry point is `server/src/app.js`.
- The server statically serves `client/`, serves `server/uploads/` at `/uploads`, mounts API routes at `/api`, and falls back HTML GET requests to `client/public/index.html`.
- The browser router maps `/` to Gallery, `/about` to About, `/commissions` to Commissions, and `/tos` to Terms of Service. Unknown client paths render Gallery.
- Commission submission crosses the browser/API boundary and then calls an external Discord webhook from the server.

## Request flow

`CommissionForm.js` → `commissionApi.js` → `POST /api/commissions` → Multer upload handling → `commissionController.js` validation → `commissionService.js` → Discord webhook.

The service also constructs `/uploads/<generated filename>` URLs, but the current webhook payload only sends text content and does not attach or include those URLs.

## Trust boundaries

- Browser input is untrusted.
- Multipart files are untrusted even when the browser uses `accept="image/*"`.
- The server-to-Discord webhook is an external integration and can fail or be unavailable.
- Uploaded files are served publicly by URL under `/uploads`; authorization and private storage are not implemented.

## Verified implementation paths

- Server composition: `server/src/app.js`
- API route: `server/src/routes/commissionRoutes.js`
- Request validation and response handling: `server/src/controllers/commissionController.js`
- Webhook integration: `server/src/services/commissionService.js`
- Client routing: `client/main.js`
- Commission UI: `client/pages/commissions.js`, `client/js/components/CommissionForm.js`
- Client API transport: `client/services/commissionApi.js`
