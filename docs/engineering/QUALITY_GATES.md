# Quality Gates and Merge Policy

This document defines the minimum evidence required before any pull request can merge. It reflects the current repository scripts and CI workflow; do not document a check as enforced until it exists and has been observed passing.

## 1. Non-negotiable merge rule

**No PR is merged while any required check is failing, pending, skipped unexpectedly, or missing.**

A contributor or agent must not:
- Merge with red or pending required checks.
- Disable, skip, soften or make a required check non-blocking to get a green result.
- Use `[skip ci]`, force-push around review, or bypass branch protections.
- Treat a local pass as a substitute for the GitHub PR checks.
- Treat a successful build as proof that behavior, accessibility or security are correct.

If a check is flaky, investigate and fix the flake. A retry may provide diagnostic evidence but does not erase the original failure; record both attempts and explain the root cause.

## 2. Current automated gates

The current `.github/workflows/ci.yml` runs the following quality job on pull requests targeting `main` and pushes to `main` or `foundation/**`:

| Gate | Command / step | Required outcome |
|---|---|---|
| Dependency installation | `npm install` | Completes successfully |
| Type safety | `npm run typecheck` | No TypeScript errors |
| Production compilation | `npm run build` | Production build succeeds |
| Unit/component tests | `npm test` | All tests pass |
| Content validation | `npm run content:validate` | All content rules pass; required locales present |
| Browser E2E | Install Chromium, then `npm run test:e2e` | Critical learner journeys pass |

The CI job is currently named `quality`. Verify the workflow file when changing scripts or job names. The workflow also uploads E2E screenshots when available; screenshots are diagnostic artifacts, not a substitute for test results.

## 3. Local pre-PR checklist

Run from the repository root:

```bash
npm install
npm run typecheck
npm run build
npm test
npm run content:validate
npx playwright install --with-deps chromium
npm run test:e2e
```

For an environment where Chromium and OS dependencies are already installed, the install step may be omitted locally; CI must continue to install its browser dependencies. Do not omit any applicable validation command from the PR evidence.

## 4. Change-specific test expectations

- **Routes/navigation:** cover direct URL load, refresh/deep link, back/forward and unknown route behavior.
- **Lesson/content:** cover required fields, all locales, code/example rendering and empty/missing content behavior.
- **Progress/persistence:** cover first use, update, reload, malformed stored data and unavailable storage.
- **Language switching:** cover English, Hindi and Hinglish and ensure content does not silently fall back.
- **Responsive UI:** verify narrow mobile and desktop layouts for materially changed screens.
- **Accessibility:** verify keyboard operation, focus visibility, semantic controls, labels and meaningful accessible names for changed interactions.
- **Performance-sensitive changes:** compare before/after bundle or interaction evidence when adding dependencies, large content or expensive rendering.
- **Security-sensitive changes:** review data handling, injection surfaces, secrets, permissions and dependency changes.

Do not claim an automated accessibility, performance, security or coverage gate exists unless it has been added to CI. Where no automated gate exists, record the relevant manual review and propose automation as a separate scoped improvement.

## 5. PR evidence required

Every PR description must include:
- What changed and why.
- Architecture areas and contracts affected.
- Test commands run and their exact outcomes.
- CI run/link and whether every required job passed.
- Screenshots or recordings for user-visible changes when useful.
- Risks, limitations and follow-up work.
- Migration/rollback notes for data, routes, dependencies or architecture changes.
- Confirmation that no checks were skipped or weakened.

## 6. Merge checklist

Before merge, the author and reviewer verify:

- [ ] PR targets `main` and is focused.
- [ ] All required GitHub Actions checks completed successfully.
- [ ] No unexpected skipped, cancelled or pending checks.
- [ ] Tests cover changed behavior and relevant boundaries.
- [ ] Content validation passes for all required locales.
- [ ] No architecture, security, accessibility or responsive regression is known.
- [ ] No secrets, generated output or unrelated files are included.
- [ ] Documentation and change history are updated.
- [ ] Review feedback is resolved.
- [ ] Explicit maintainer approval is present.

## 7. Repository settings still required

Documentation alone cannot technically prevent a maintainer from merging. To enforce this policy on GitHub, a repository administrator should configure branch protection or a ruleset for `main`:

1. Require a pull request before merging.
2. Require the `quality` status check (or the exact check name exposed by GitHub Actions).
3. Require the branch to be up to date before merging, if compatible with the team's workflow.
4. Require at least one approving review, if a reviewer is available.
5. Dismiss stale approvals when new commits are pushed.
6. Block force pushes and branch deletion.
7. Restrict bypass permissions; do not grant routine agents bypass access.
8. Keep administrators subject to the rules where the repository plan/settings allow it.

After enabling protection, create a test PR and verify that GitHub blocks merge when the required check is pending or failing. Revisit the exact required check name if the workflow is renamed.

## 8. Future gate maturity

Add new automated gates only with clear ownership and stable signal:
- Lint/format check, if a maintained tool and scripts are introduced.
- Coverage reporting with an agreed threshold and changed-code strategy.
- Accessibility automation for critical routes.
- Dependency/security scanning and secret scanning.
- Bundle-size budgets and performance smoke checks.

Do not invent arbitrary thresholds. Establish a baseline, document the threshold and failure policy, then enforce it in CI.
