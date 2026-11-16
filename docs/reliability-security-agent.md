# Reliability & Security Agent Laws

This is the additional role identified from the codebase. It exists because the project accepts personal contact information and uploaded files, then forwards data to an external webhook and serves uploaded files publicly.

- Secrets must come from a deliberate environment/configuration mechanism and must never be committed or rendered to the browser.
- Verify the webhook dependency at startup or fail with a diagnosable, non-secret error. `DISCORD_WEBHOOK` is currently referenced but not defined in the repository.
- Bound upload count, byte size, type, storage location, filename handling, and retention. MIME prefixes alone are not sufficient content validation for a hardened deployment.
- Assume public uploads are permanent and discoverable until a reviewed private-storage policy exists.
- Do not log names, contact information, details, webhook URLs, or file paths unless the logging policy explicitly permits redacted diagnostics.
- Add request timeouts and controlled retry/idempotency behavior before treating a webhook-backed submission as production reliable.
- Define deployment origin, HTTPS, proxy behavior, CORS policy if the client/server split changes, and operational rollback before launch. These are currently unknown.
- Report security-sensitive unknowns instead of filling them with convenient defaults.

Primary sources: `server/src/app.js`, `server/src/routes/commissionRoutes.js`, `server/src/controllers/commissionController.js`, `server/src/services/commissionService.js`.
