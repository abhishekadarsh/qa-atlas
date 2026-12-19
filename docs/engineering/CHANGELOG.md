# Engineering Change Log

This log records meaningful product, architecture, tooling and quality-policy changes. Newest entries go first.

## 2026-12-19 — Engineering guardrails introduced

- Added repository-wide agent and contributor contract in `AGENTS.md`.
- Documented current architecture boundaries and scaling guardrails.
- Defined the existing CI commands as minimum quality gates and stated the no-merge-on-failure policy.
- Added a PR checklist template.
- Important: GitHub branch protection is a separate repository setting and is not enabled by these documents alone. It must be configured and verified by a repository administrator.

## 2026-12-19 — QA Atlas foundation (first MVP PR)

The initial foundation was merged to `main` in PR #1. It established the React/TypeScript/Vite application, learning experience foundation, multilingual content direction, styling, tests, content validation and GitHub Actions CI. The first flagship path is Playwright + TypeScript — Zero to Framework.

This entry summarizes the foundation milestone; consult the merged PR and source history for the authoritative file-by-file change record.
