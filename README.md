# QA Atlas

**Learn QA. Evolve with AI.**

QA Atlas is a practical, QA-focused learning platform that helps learners progress from manual testing fundamentals to automation, SDET engineering and AI-enabled quality engineering.

> The future of QA is intelligent.

## Product direction

- **Audience:** aspiring testers, manual QA engineers, automation engineers and SDETs.
- **Learning schools:** Manual Testing, Automation Testing, SDET Engineering, AI for QA Engineering, Modern Quality Engineering, and Career & Interview Prep.
- **Languages:** English, Hindi and Hinglish.
- **Learning experience:** practical lessons, code examples, interactive diagrams, guided playback, optional captions and browser-based narration, exercises and knowledge checks.
- **MVP approach:** static-first, free-first and mobile-responsive. No account, backend or paid AI API is required for the initial release.

## Initial learning release

The first flagship path is **Playwright + TypeScript — Zero to Framework**. The foundation includes a multilingual homepage, learning-school overview, reusable lesson experience, first Playwright lesson, local progress, quiz, content validation and automated quality checks.

## Tech stack

- React + TypeScript + Vite
- React Router
- Responsive CSS design system
- Vitest + Testing Library
- Playwright E2E
- GitHub Actions CI

## Getting started

Requirements: Node.js 22+ and npm.

```bash
npm install
npm run dev
```

Useful commands:

```bash
npm run typecheck
npm test
npm run content:validate
npm run test:e2e
npm run build
```

## Repository structure

```text
src/
  app/                 # Application routes
  components/layout/   # Shared site shell
  content/             # Learning school and lesson content
  features/            # Homepage, learning paths, lessons
  lib/                 # Language and progress utilities
  styles/              # Design system and responsive styles
  types/               # Shared content types
tests/e2e/              # Critical learner journeys
scripts/                # Content validation
.github/workflows/      # CI
```

## Content rules

Every published lesson must provide English, Hindi and Hinglish content. Missing translations must be treated as validation errors rather than silently falling back to English. Keep technical terms consistent and preserve a practical, learner-first tone.

## Brand system

- Midnight: `#10182B`
- Atlas Blue: `#25395D`
- Sky Blue: `#65B9F4`
- AI Violet: `#9B83F6`
- Typography: DM Sans, Noto Sans Devanagari, DM Mono

## Current status

Foundation implementation on branch `foundation/mvp-scaffold`. This repository is the source of truth for product code and learning content.
