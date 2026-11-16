# Testing Agent Laws

Scope: verification strategy and regression safety.

- A change is not complete because the edited file parses. Verify the user-visible flow and the contract boundary it crosses.
- For API work, cover: valid multipart submission, missing `name`, missing `contact`, oversized file, non-image file, webhook failure, and unexpected server failure.
- For frontend work, cover: every client route, unknown-route fallback, commission form validation, successful submission, failed submission, and asset loading.
- For UI work, inspect keyboard focus, narrow viewport layout, image fallback behavior, and readable error/success states.
- Use a real test harness when one exists. The current `server/package.json` exposes only `start` and `dev`; no test script is present. Until a harness is added, record manual verification commands and their results rather than claiming automated coverage.
- Do not weaken tests to preserve broken behavior. If current behavior is intentionally changed, update the contract and test the new invariant.
- Re-run the smallest relevant check after each fix, then run the broader regression check before handoff.

Primary sources: `server/package.json`, `docs/contracts.md`, and all implementation paths named by the changed contract.
