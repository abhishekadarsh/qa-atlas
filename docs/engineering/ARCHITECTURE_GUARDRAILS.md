# Architecture Guardrails

These guardrails protect QA Atlas from accidental complexity and preserve a path to scale without prematurely building infrastructure.

## 1. Current architecture (baseline)

| Area | Current responsibility | Expected location |
|---|---|---|
| Application entry and routing | Bootstrap, router and route composition | `src/main.tsx`, `src/app/` |
| Shared layout | Site-wide shell and navigation | `src/components/layout/` |
| Product features | Homepage, learning paths and lesson experiences | `src/features/` |
| Learning content | Schools, paths, lessons and localized content | `src/content/` |
| Shared utilities | Language, progress and cross-feature helpers | `src/lib/` |
| Shared contracts | Reusable TypeScript domain/content types | `src/types/` |
| Styling | Tokens, global rules and responsive styles | `src/styles/` |
| Automated tests | Unit/component and browser journeys | `src/**`, `tests/e2e/` |
| Validation scripts | Content and repository validation | `scripts/` |

This is a description of the current baseline, not permission to force every future feature into these exact folders. Inspect existing conventions before adding a new boundary.

## 2. Dependency direction

Prefer a one-way dependency flow:

- App/routes compose features and shared layout.
- Features may use shared components, shared types, utilities and content contracts.
- Shared components and utilities must not import feature-specific modules.
- Content modules must not import React components or browser UI.
- Types should remain lightweight and independent of runtime implementations.
- Tests should exercise public behavior and should not become production dependencies.

Avoid circular dependencies. If two modules need each other, move the shared contract or behavior to the narrowest neutral layer rather than adding cross-imports.

## 3. Content architecture and localization

- Keep lesson/catalogue data separate from rendering components.
- Validate required fields and all supported locales before content is considered publishable.
- English, Hindi and Hinglish are required for each published lesson.
- Do not silently substitute English when a translation is missing.
- Keep technical vocabulary consistent; preserve code, commands and API names across translations.
- Large future content sets should be loaded by learning path or lesson rather than bundled eagerly into every route.

## 4. UI and state

- Prefer small, focused components with explicit props and typed events.
- Keep state local unless multiple distant consumers demonstrably need the same state.
- Derive values instead of storing duplicate state.
- Keep persistence behind a small utility boundary; components should not independently manipulate storage formats.
- Treat browser storage as optional and fallible. Handle unavailable, malformed or outdated data safely.
- Use semantic HTML, keyboard support, focus states, accessible names and reduced-motion-aware behavior.
- Avoid layout shifts and test narrow mobile viewports as well as desktop.

## 5. Performance and scaling

Scaling means maintaining predictable performance and maintainability as lessons, users, routes and contributors grow—not adding infrastructure prematurely.

- Avoid unbounded loops, repeated expensive work during render and unnecessary global re-renders.
- Avoid importing large optional modules on the initial route; use route/feature-level lazy loading when bundle evidence justifies it.
- Do not add dependencies for trivial functionality.
- Keep client-side data bounded and avoid duplicating the same catalogue in multiple formats.
- For future remote data: define typed request/response contracts, pagination, request timeouts, cancellation where appropriate, explicit loading/error/empty states, and retry limits.
- For future persistence: define schema versioning, migration and failure behavior before changing stored formats.
- For future shared state or services: document ownership, lifecycle, concurrency, rate limits, caching/invalidation and observability.
- Measure before optimizing. Record the affected user journey and a baseline; avoid speculative micro-optimizations.

## 6. Security and privacy

- Never place secrets in source, Vite client environment variables, fixtures, screenshots or logs.
- Treat all user-provided content and remote data as untrusted.
- Avoid unsafe HTML injection. If rich content is introduced, use a reviewed, constrained rendering strategy.
- Minimize collection and retention of user data. The current MVP should not acquire identity or analytics infrastructure without a product requirement and privacy review.
- Keep dependency versions and GitHub Actions permissions intentional; workflows should use least privilege.

## 7. Architecture change protocol

Any change that introduces a new runtime dependency, global state mechanism, backend/API, database, authentication, analytics, cross-cutting abstraction, or major folder/route restructuring must include:

1. The concrete problem and why the current design cannot solve it cleanly.
2. At least one simpler alternative considered.
3. Impact on bundle size, runtime performance, maintainability, security and operational cost.
4. Migration and rollback strategy.
5. Tests and measurable acceptance criteria.

Document lasting decisions in an ADR under `docs/engineering/decisions/`. Do not create an ADR for routine local implementation details.

## 8. Review red flags

Request changes when a PR introduces:
- Circular imports or shared-to-feature dependencies.
- Duplicate sources of truth for content, locale or domain rules.
- Broad `any` usage or unexplained type assertions.
- Unbounded client data or unpaginated remote lists.
- Silent fallback for required translations.
- Direct storage/network access scattered across UI components.
- Unnecessary dependencies, services or infrastructure.
- Disabled tests, weakened thresholds or hidden CI bypasses.
- Accessibility, responsive behavior or security regressions.
