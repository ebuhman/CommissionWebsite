# Known Gaps and Explicit Unknowns

These are observations from the current code, not fixes made by the documentation task.

## Confirmed gaps

- `server/src/validators/commissionValidator.js` is empty and is not imported by the route or controller.
- The commission integrations require valid `DISCORD_WEBHOOK`, `NOTION_API_KEY`, and `NOTION_DATABASE_ID` values in the runtime environment; live provider access is not verified in this repository.
- `server/src/services/commissionService.js` records redacted provider outcomes, but dual-provider operations are not atomic. If one provider succeeds and the other fails, automatic retries are disabled and manual reconciliation is required.
- The live Notion database schema and `Not started` option are validated on the first submission and cached until process restart; configuration/schema failures remain runtime failures until corrected.
- The browser and server now support up to five selected images, but browser-declared MIME types are not a substitute for binary content-signature validation in a hardened deployment.
- Submission protection state is process-local and in memory: the three-attempt IP quota, contact locks, successful-contact records, and idempotency records reset when Render Free sleeps, restarts, redeploys, or performs maintenance. This is a best-effort abuse control, not durable enforcement.
- `server/src/app.js` currently sets Express `trust proxy` to one hop for Render so `req.ip` can identify the client. The correct trusted-proxy configuration must still be verified against the final Render network path; an incorrect setting could merge visitors into one quota or accept an untrusted forwarded address.
- There is no root `package.json`, no client package manifest, and no test script in `server/package.json`.
- The static commission form now has labels, loading/disabled state, and explicit handling for rejected fetches and invalid JSON responses; visual browser testing remains manual because no test harness exists.
- No CI, deployment, database, authentication, monitoring, backup, or rollback configuration is present.
- Several gallery entries use dates later than the repository context date; whether those are intentional filenames or future-dated content is unknown.

## Unknowns requiring a human decision

- Intended hosting provider and production URL.
- Whether binary image signature validation should be added beyond the exact multipart MIME allowlist.
- Required Discord webhook payload format and whether image attachments must be delivered.
- Whether commission submissions need persistence beyond Discord.
- Supported browsers and accessibility conformance target.
- Ownership and approval process for pricing, Terms of Service, and published gallery content.
- The final agent roster and whether unanimous documentation sign-off will be automated.
- Whether durable rate-limit and idempotency storage is required after the initial Render Free deployment.

## Verification note

Checked against the files referenced above on 2026-11-16. Re-check this file whenever any listed implementation path changes.

## Change impact and verification

- Affected operational assumptions: Render Free process lifetime, proxy-derived IP identity, and commission submission replay protection. Discord/Notion payloads and other routes are unaffected.
- Current implementation sources: `server/src/services/submissionProtection.js`, `server/src/app.js`, `server/src/routes/commissionRoutes.js`, and `server/src/controllers/commissionController.js`.
- Checked against the implementation and the existing documentation on 2026-11-16. Verification included JavaScript syntax checks, isolated protection behavior checks, and `git diff --check`; no automated test harness exists. Re-check this file whenever any listed implementation path or deployment configuration changes.
