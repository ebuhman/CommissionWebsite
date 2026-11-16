# Do-or-Die Laws for Every Agent

These laws apply regardless of role.

1. **Read the docs before the code.** Load every file under `docs/` and say which files were loaded before proposing or making a change.
2. **Code is the current-state authority.** Never turn a plausible assumption into a documented fact. Cite the source path; use `UNKNOWN — needs human confirmation` when evidence is missing.
3. **Preserve contracts.** A route, field name, status code, URL, CSS class, asset path, pricing value, legal statement, or user-facing message is a contract until deliberately changed and reviewed.
4. **Trace the whole flow.** For a change, inspect the producer, consumer, transport, validation, error path, and user-visible result. A local edit is not local if it crosses client/server boundaries.
5. **No silent contract changes.** Renaming `name`, `contact`, `details`, or `image`, changing `/api/commissions`, or changing response shape requires coordinated client, server, docs, and test updates.
6. **Fail safely.** Do not expose secrets, raw server errors, local filesystem paths, uploaded content, or personal contact data in logs or responses.
7. **Do not weaken validation to make a demo pass.** Client checks improve UX; server checks are authoritative. Both sides must agree on limits and accepted types.
8. **Protect user promises.** Pricing, Terms of Service, privacy/publication choices, payment language, and completion expectations are product behavior, not filler copy.
9. **Respect existing visual language.** Use the tokens and component patterns already in `client/css` and `client/js/components` before adding new styles or markup.
10. **Every failure needs a usable path forward.** Loading, validation, network, webhook, missing asset, and unknown-route failures must be understandable to the user and diagnosable by maintainers.
11. **Test the blast radius.** At minimum, exercise the changed route or page, the happy path, invalid input, and the failure path. If no test harness exists, perform a documented manual check and record the limitation.
12. **One concern per change.** Do not combine a requested feature with unrelated refactors or “cleanup” that changes behavior.
13. **Documentation and code move together.** If a contract or invariant changes, update `contracts.md` and the relevant role guide in the same change.
14. **Stop on ambiguity.** Do not invent deployment, authentication, database, webhook, or ownership details. Mark them unknown and request a decision when implementation depends on them.
