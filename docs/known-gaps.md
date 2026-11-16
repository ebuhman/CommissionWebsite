# Known Gaps and Explicit Unknowns

These are observations from the current code, not fixes made by the documentation task.

## Confirmed gaps

- `server/src/validators/commissionValidator.js` is empty and is not imported by the route or controller.
- `server/src/services/commissionService.js` references `DISCORD_WEBHOOK` without declaring it or reading it from `process.env`; the commission path is therefore not verified to run successfully.
- `BASE_URL` is hard-coded to `http://localhost:3000`.
- `server/src/services/commissionService.js` logs submitted name, contact, details, and generated file URLs.
- `/uploads` is publicly served and has no authorization or retention policy.
- The browser allows one selected image, while Multer accepts up to five files.
- There is no root `package.json`, no client package manifest, and no test script in `server/package.json`.
- The commission form has no visible labels, loading/disabled state, or explicit handling for a rejected fetch/invalid JSON response.
- No CI, deployment, database, authentication, monitoring, backup, or rollback configuration is present.
- Several gallery entries use dates later than the repository context date; whether those are intentional filenames or future-dated content is unknown.

## Unknowns requiring a human decision

- Intended hosting provider and production URL.
- Whether uploaded reference images should be public, private, retained, or deleted after forwarding.
- Required Discord webhook payload format and whether image attachments must be delivered.
- Whether commission submissions need persistence beyond Discord.
- Supported browsers and accessibility conformance target.
- Ownership and approval process for pricing, Terms of Service, and published gallery content.
- The final agent roster and whether unanimous documentation sign-off will be automated.

## Verification note

Checked against the files referenced above on 2026-11-16. Re-check this file whenever any listed implementation path changes.
