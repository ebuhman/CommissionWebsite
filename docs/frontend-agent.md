# Frontend Agent Laws

Scope: browser routing, page composition, components, client data, and API calls.

- Keep page construction compatible with the route map in `client/main.js`; a new page requires a route decision and a direct navigation path.
- Browser pages are delivered as static documents from `client/public`; new or changed pages must update the explicit mappings in `server/src/app.js` and preserve direct-link behavior.
- Use DOM text APIs (`textContent`) for user-controlled or data-driven text. Do not introduce unsafe HTML injection.
- Keep component responsibilities narrow: page composition in `client/pages`, reusable DOM in `client/js/components`, transport in `client/services`, content in `client/data`.
- Do not rename form fields without updating the server contract and `docs/contracts.md`.
- Client validation is for immediate feedback only; never remove server validation because the browser validates first.
- Commission submission must handle network rejection, non-JSON responses, unsuccessful JSON responses, and duplicate submission state. The current implementation does not fully do this; improvements must preserve the success/failure contract.
- The commission form now uses repeated `image` fields for up to five PNG/JPEG/WebP files no larger than 5 MiB each, with accessible guidance, loading state, duplicate prevention, and recoverable errors. Sources: `client/js/components/CommissionForm.js`, `client/js/commission-form.js`, and `client/services/commissionApi.js`.
- Asset path changes must be checked against the static root configured in `server/src/app.js`.
- Gallery images use optimized WebP thumbnails for grid loading and separate full-size WebP assets for modal viewing; preserve the `data-full-src`, lazy-loading, and asynchronous-decoding behavior when changing gallery rendering.
- When changing pricing, gallery inventory, About links, or Terms of Service, treat the data/copy as user-facing product behavior and test the affected page.

Primary sources: `client/main.js`, `client/pages`, `client/js/components`, `client/services/commissionApi.js`, `client/data`, `client/public/index.html`.
