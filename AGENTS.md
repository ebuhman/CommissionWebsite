# Agent Working Agreement

This file is the entry point for every agent working in this repository.

## Mandatory start-of-session procedure

Before inspecting implementation files for a change, read every file under `docs/`.
At minimum, read `docs/README.md`, `docs/agent-laws.md`, `docs/contracts.md`, and the role guide that matches the work.
In your update, state which docs were loaded.

If a requested change conflicts with a documented contract, stop and identify the conflict before editing code. If the documentation is stale or incomplete, update the relevant documentation in the same change or record the fact as `UNKNOWN — needs human confirmation`; never guess.

## Documentation change gate

Documentation is living project memory. A change to `docs/` must:

1. cite the implementation paths it is based on;
2. distinguish current behavior from intended behavior;
3. list affected contracts and blast radius;
4. record how the claim was verified; and
5. receive review from the documentation owner(s) before being treated as authoritative.

Do not claim that a human or named agent approved a document unless that approval actually happened. This repository does not currently contain agent definitions or an approval automation; those are `UNKNOWN` until created.

## Before committing implementation changes

- Compare the proposed change with `docs/contracts.md`.
- Run the applicable checks in `docs/testing-agent.md`.
- Update docs in the same change when a route, payload, user-visible behavior, asset path, environment variable, or operational assumption changes.
- Never repair an unrelated defect just because you discovered it. Record it in `docs/known-gaps.md` or report it separately.
