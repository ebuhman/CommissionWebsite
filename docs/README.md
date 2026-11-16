# Project Documentation: Commission Website

This folder is the project's living memory and source of truth for safe autonomous work. Every agent must read it before making changes; `AGENTS.md` enforces that workflow.

The documentation is intentionally law-focused. A rule is “do or die” when violating it can break a route, data contract, user promise, asset, or deployable behavior. The codebase is still early, so this folder separates verified current behavior from intended practice and from unknowns.

## Read order

1. `agent-laws.md` — rules that apply to every role.
2. `architecture.md` — verified system shape and request flow.
3. `contracts.md` — exhaustive known public contracts.
4. The role guide for the task:
   - `ui-agent.md`
   - `frontend-agent.md`
   - `backend-agent.md`
   - `testing-agent.md`
   - `user-perspective-agent.md`
   - `reliability-security-agent.md`
5. `known-gaps.md` — confirmed risks and unresolved questions.

## Documentation status

These documents are a grounded baseline, not proof that the application is production-ready. They were verified against the repository files listed in each document on 2026-11-16. No automated test suite, CI workflow, deployment configuration, database schema, or agent-consensus mechanism is present in the repository at that time.

## Update rule

If implementation changes, update the affected documentation in the same change. Contract documentation must never use “etc.” or a sampled list. If a fact cannot be verified from code or an explicit human decision, write `UNKNOWN — needs human confirmation`.
