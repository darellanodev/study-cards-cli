# Implementation Plan: Interactive Flashcard Study Session

**Branch**: `001-flashcard-session` | **Date**: 2026-06-14 | **Spec**: specs/001-flashcard-session/spec.md

**Input**: Feature specification from `/specs/001-flashcard-session/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Build a minimal CLI flashcard study app (study-cards-cli) in Node.js +
TypeScript. Users load a `questions.md` file, answer questions
interactively, get immediate correct/incorrect feedback, see a summary,
and receive a second round for wrong answers. Architecture is modular:
Markdown parser, answer evaluator, CLI interaction layer — all
decoupled for testability.

## Technical Context

**Language/Version**: Node.js 18+ (LTS), TypeScript 5.x with strict mode

**Primary Dependencies**: None beyond Node.js built-ins (fs, path,
readline). Custom Markdown parser, no external libraries.

**Storage**: Local filesystem — reads a single Markdown file, no
database, no persistence.

**Testing**: Vitest (unit tests for parser, evaluator, session logic)

**Target Platform**: Windows / macOS / Linux (cross-platform Node.js CLI)

**Project Type**: CLI tool (single project, no monorepo)

**Performance Goals**: Session start in <500ms; per-question feedback in
<100ms; handles files with up to 500 flashcards.

**Constraints**: Offline-only; no network; filesystem access to provided
path only.

**Scale/Scope**: Single user, single terminal session. No concurrency,
no multi-user, no server.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Check | Status |
|-----------|-------|--------|
| I. Simplicity First (NON-NEGOTIABLE) | Zero external deps; custom parser; no over-engineering | ✅ PASS |
| II. Markdown-Driven Data | All data in plain Markdown files | ✅ PASS |
| III. Terminal-First UX | CLI-only; stdin/stdout/stderr interaction | ✅ PASS |
| IV. Test-First (NON-NEGOTIABLE) | Vitest configured; business logic decoupled from I/O | ✅ PASS |
| V. Modular Separation | Parser / Evaluator / CLI layers clearly separated | ✅ PASS |

**No violations.** All constitution gates pass without need for
Complexity Tracking.

## Project Structure

### Documentation (this feature)

```text
specs/001-flashcard-session/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
src/
├── parser/
│   └── markdown.ts       # Markdown → Flashcard[] parsing
├── evaluator/
│   └── evaluator.ts      # Answer comparison logic
├── session/
│   └── session.ts        # Session orchestration (rounds, state)
├── cli/
│   └── cli.ts            # CLI entry, readline I/O, display
└── types.ts              # Shared types (Flashcard, SessionState, etc.)

tests/
├── unit/
│   ├── parser.test.ts
│   ├── evaluator.test.ts
│   └── session.test.ts
└── integration/
    └── cli.test.ts
```

**Structure Decision**: Single project with `src/` for source and
`tests/` for Vitest tests. Modules follow architectural layers: parser,
evaluator, session, cli. No monorepo or multi-package setup — keeps it
simple and aligned with the Simplicity First principle.

## Complexity Tracking

> Not needed — all constitution gates pass.
