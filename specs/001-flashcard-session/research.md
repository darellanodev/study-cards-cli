# Research: Interactive Flashcard Study Session

**Phase**: 0 — Research & Unknowns Resolution

## Overview

No NEEDS CLARIFICATION items existed in the spec or technical context.
All technical decisions were provided by the user. This document
captures the confirmed decisions and rationale.

## Confirmed Decisions

### Language & Runtime

**Decision**: Node.js 18+ with TypeScript 5.x (strict mode)

**Rationale**: User requirement. Node.js built-ins (fs, path, readline)
provide all necessary I/O without external dependencies.

**Alternatives considered**: Python (not chosen — user specified
Node.js/TypeScript), Rust (overkill for this scope).

### Dependencies

**Decision**: Zero external runtime dependencies. Use Node.js built-in
modules only.

**Rationale**: User specified "minimalist, no unnecessary frameworks"
and "custom Markdown parsing". Built-in `fs` for file I/O, `readline`
for terminal interaction, `path` for path resolution.

**Alternatives considered**: `commander`/`cac` for CLI parsing (not
needed — single argument), `marked` for Markdown (not needed — custom
parser sufficient for `## heading` format).

### Markdown File Format

**Decision**: `## Question` heading followed by answer text (until next
heading or EOF). Leading/trailing whitespace trimmed.

**Rationale**: The simplest Markdown convention that maps 1:1 to
question-answer pairs. No frontmatter, no nested syntax needed.

### Answer Matching

**Decision**: Case-insensitive exact string comparison.

**Rationale**: Adequate for factual study cards (capitals, definitions,
dates). Simple to implement and test. Trimmed comparison avoids
whitespace mismatches.

### Architecture

**Decision**: Four-layer module separation:
1. `parser/` — Markdown → Flashcard[]
2. `evaluator/` — Answer comparison
3. `session/` — Round orchestration, state tracking
4. `cli/` — Terminal I/O, display formatting

**Rationale**: User specified "claramente separada en módulos" and
"lógica de negocio desacoplada de entrada/salida". This separation
enables unit testing of parser, evaluator, and session logic without
CLI I/O.

### Testing

**Decision**: Vitest for unit + integration tests.

**Rationale**: User specified Vitest. Fast, TypeScript-native, minimal
config.

### Second Round Logic

**Decision**: Auto-trigger after round 1 if any incorrect answers.
Second round contains only failed questions. Session ends after round 2
regardless of results.

**Rationale**: Spec requirement (FR-010, FR-011). No third round to
avoid infinite loops.
