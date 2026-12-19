# AGENTS.md — QA Atlas Engineering Contract

This file is the repository-wide operating contract for AI agents and human contributors. Read it before inspecting or changing code. The more detailed rules live in `docs/engineering/`.

## 1. Product and current baseline

QA Atlas is a practical, QA-focused learning platform. Its first learning path is **Playwright + TypeScript — Zero to Framework**.

Current implementation baseline (the first foundation PR, merged to `main`):
- React 19 + TypeScript + Vite 5; React Router 7.
- Responsive CSS design system.
- Learning content and school definitions under `src/content/`.
- Route/page features under `src/features/`; shared shell under `src/components/layout/`.
- Shared language and progress utilities under `src/lib/`; shared types under `src/types/`.
- Vitest + Testing Library for unit/component tests; Playwright for browser E2E.
- GitHub Actions CI; static-first, free-first MVP with no required backend, account system, or paid AI API.
- English, Hindi and Hinglish are supported. Published lesson content must provide all three; missing translations are validation failures.

Do not assume this list is exhaustive. Inspect the current code and package scripts before making decisions. The repository is the source of truth.

## 2. Mandatory working rules

1. **Inspect before editing.** Read the relevant files, callers, tests, types, package scripts and workflows. Trace data flow before changing shared contracts.
2. **Preserve architecture.** Prefer the smallest coherent change. Do not introduce a new framework, state manager, runtime dependency, service, abstraction layer or design system without a written rationale and explicit maintainer approval.
3. **No speculative rewrites.** Do not rewrite working modules, rename public contracts, reorganize folders, or perform broad formatting unrelated to the task.
4. **Types are contracts.** Avoid `any`, unsafe casts, non-null assertions and duplicated domain types. If unavoidable, narrowly scope and explain them.
5. **Keep boundaries clear.** Content belongs in content modules; reusable UI in shared components; page/learning workflows in features; cross-feature utilities in `src/lib/`; shared contracts in `src/types/`. Do not create circular imports or make shared layers depend on feature-specific implementations.
6. **Keep the MVP simple.** Preserve static-first operation. Do not add a backend, database, authentication, telemetry vendor or paid API merely to solve a local UI problem.
7. **Protect accessibility and localization.** Use semantic HTML, keyboard-operable controls, visible focus, meaningful labels, responsive layouts, and all required language variants for published learning content.
8. **Test behavior, not implementation details.** Add or update tests for changed behavior, including relevant error, empty and boundary states.
9. **No hidden weakening.** Never delete, skip, quarantine, loosen, or make a quality check non-blocking merely to get a green build. Any proposed exception requires a documented reason, risk, owner and explicit maintainer approval.
10. **No secrets.** Never commit credentials, tokens, personal data, local environment files, generated build output, or sensitive test data.
11. **Review the final diff.** Check for unrelated changes, accidental generated files, debug statements, dead code, dependency churn and documentation drift.
12. **Report honestly.** State exactly which checks ran and passed, which were not run, known limitations, and the commit/PR. Never call a change verified if the corresponding check did not run.

## 3. Required workflow for every change

1. Read this file and the relevant engineering documents.
2. Inspect the current branch, working tree, architecture and existing implementation.
3. Create a focused branch from the latest `main`; do not work directly on `main`.
4. Write a short plan for non-trivial work. Identify affected modules, contracts, risks, tests and rollback considerations.
5. Implement the smallest complete change. Keep commits focused and descriptive.
6. Add/update tests and documentation in the same change.
7. Run every applicable local gate in `docs/engineering/QUALITY_GATES.md`.
8. Review the complete diff and verify no gate was bypassed.
9. Open a PR with the repository template. Include evidence, risk, test results and migration/rollback notes.
10. Wait for all required CI checks and review requirements to pass. Fix failures at their source; do not merge around them.
11. Merge only after explicit human approval and all required gates are green.

## 4. Architecture and scaling rules

Follow `docs/engineering/ARCHITECTURE_GUARDRAILS.md`. In short:
- Keep UI, content, domain types and infrastructure concerns separated.
- Keep components small and composable; avoid giant route components and duplicated business rules.
- Keep content data-driven and validated; do not embed large lesson catalogues in UI components.
- Keep state local by default. Lift state only to the narrowest common owner; introduce global state only when a demonstrated cross-feature need exists.
- Avoid unnecessary network calls, eager heavy imports and unbounded client-side collections.
- For future APIs, define typed boundaries, explicit error/loading states, pagination and timeouts. Do not add a backend until a concrete requirement exists.
- Any caching, persistence, concurrency or background processing must have bounded resource use and explicit invalidation/failure behavior.

## 5. Stop conditions

Stop and report before proceeding if:
- The task requires a breaking architecture or data-contract change not covered by the request.
- Existing tests expose a pre-existing failure that makes safe attribution unclear.
- A check would need to be disabled, weakened or skipped to proceed.
- Secrets, production data, destructive operations or permissions are involved.
- The requested change conflicts with these rules or creates a material scalability/security/accessibility regression.

Do not silently make a risky choice. Present the evidence, options and recommended minimal path for maintainer decision.

## 6. Documentation obligations

For every meaningful change:
- Update the relevant README or engineering document if behavior, setup, architecture or operational steps change.
- Add an entry to `docs/engineering/CHANGELOG.md` for user-visible behavior, architecture, tooling or CI policy changes.
- Add a short Architecture Decision Record when introducing a lasting architectural choice, dependency, service, persistence mechanism or cross-cutting pattern.
- Keep this file and the quality gates aligned with the actual scripts and workflows.

## 7. Definition of done

A change is done only when implementation, tests, documentation, review and applicable CI gates are complete; no known high-severity issue is left unexplained; and the PR is approved. A green build alone is not approval to merge.
