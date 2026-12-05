# Backend Agent Laws

Scope: Express composition, routes, validation, uploads, and external integrations.

- Keep the route/controller/service boundary clear: routing configures transport, controllers validate and shape HTTP responses, services perform business/integration work.
- Treat all request fields and files as hostile input. Validate presence, type, length, count, MIME/content, and storage behavior on the server.
- Keep the `POST /api/commissions` contract synchronized with `CommissionForm.js` and `commissionApi.js`.
- Never log raw contact details, webhook secrets, or uploaded content in production-safe logs. The current service logs personal submission fields; this is a documented risk and must be addressed intentionally.
- Never hard-code a production origin. `BASE_URL` is currently hard-coded to `http://localhost:3000`; any deployment change must define a reviewed origin strategy.
- Do not expose uploads publicly without an explicit decision that they are public. Current `/uploads` behavior is public and unauthenticated.
- Handle temporary files and rejected uploads deliberately. A validation failure must not leave unmanaged files behind.
- External webhook failure is a user-visible submission failure. Do not return `201` unless the required integration succeeded.
- Do not treat the empty `commissionValidator.js` as active validation. Either wire it into the request path or remove it deliberately in a documented change.
- The current commission implementation uses Multer memory storage, accepts at most five files of no more than 5 MiB each with exact MIME types `image/png`, `image/jpeg`, and `image/webp`, forwards buffers to Discord, and does not retain or publicly serve uploads. Multer size failures map to a safe 400 response stating the 5 MiB limit. See `server/src/routes/commissionRoutes.js`, `server/src/app.js`, and `server/src/services/commissionService.js`.
- `server/src/services/commissionService.js` validates the live Notion data-source schema on the first submission and caches it until restart. It writes only the confirmed `Task name`, `Status`, compatible Rich Text commissioner, and `Description` properties, omitting blank fields.
- Dual-provider writes are non-atomic: record redacted provider outcomes, return failure on partial success, do not retry automatically, and document manual reconciliation.

Primary sources: `server/src/app.js`, `server/src/routes/commissionRoutes.js`, `server/src/controllers/commissionController.js`, `server/src/services/commissionService.js`, `server/src/validators/commissionValidator.js`.
