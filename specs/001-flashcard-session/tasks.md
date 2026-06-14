---

description: "Task list for interactive flashcard study session feature"

---

# Tasks: Interactive Flashcard Study Session

**Input**: Design documents from `/specs/001-flashcard-session/`

**Prerequisites**: plan.md (required), spec.md (required for user stories),
research.md, data-model.md, contracts/

**Tests**: Tests are REQUIRED per constitution principle IV (Test-First).
Write tests BEFORE implementation code (Red-Green-Refactor).

**Organization**: Tasks are grouped by user story to enable independent
implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- Paths shown below assume single project structure per plan.md

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Initialize Node.js project with package.json and TypeScript
      configuration (tsconfig.json with strict mode)
- [X] T002 [P] Configure Vitest in vitest.config.ts with TypeScript support
- [ ] T003 [P] Configure ESLint and Prettier for code quality

---

## Phase 2: Foundational (Blocking Prerequisites)

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T004 [P] Create directory structure: src/parser, src/evaluator,
      src/session, src/cli, tests/unit, tests/integration
- [X] T005 Create shared types (Flashcard, SessionState, SessionResult)
      in src/types.ts per data-model.md

**Checkpoint**: Foundation ready — user story implementation can now begin

---

## Phase 3: User Story 1 - Load Questions and Start Session (Priority: P1) 🎯 MVP

**Goal**: User runs `study-cards questions.md`, the file is parsed, and the
first question is displayed in the terminal.

**Independent Test**: Run the CLI with a valid `questions.md` file and verify
the first question appears. Run with a non-existent file and verify error + exit code 1.
Run with an empty file and verify "No questions found" + exit code 2.

### Tests for User Story 1 ⚠️

> **Write these tests FIRST, ensure they FAIL before implementation**

- [X] T006 [P] [US1] Write unit test for Markdown parser (valid file with 3
      flashcards) in tests/unit/parser.test.ts
- [X] T007 [P] [US1] Write unit test for Markdown parser (file not found,
      empty file, malformed entries) in tests/unit/parser.test.ts
- [X] T008 [P] [US1] Write unit test for CLI argument parsing and file
      validation in tests/unit/cli.test.ts

### Implementation for User Story 1

- [X] T009 [US1] Implement Markdown parser (read file, parse `##` headings,
      extract question-answer pairs) in src/parser/markdown.ts
- [X] T010 [US1] Implement CLI entry point (argument parsing, file
      validation, first-question display) in src/cli/cli.ts

**Checkpoint**: At this point, User Story 1 should be fully functional and
testable independently

---

## Phase 4: User Story 2 - Answer Questions with Feedback (Priority: P1)

**Goal**: User sees a question, types an answer, receives immediate
correct/incorrect feedback, and advances to the next question.

**Independent Test**: Start a session, answer correctly and verify "Correct!"
feedback. Answer incorrectly and verify "Incorrect. The correct answer is:"
feedback. Verify advancing through all questions.

### Tests for User Story 2 ⚠️

> **Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T011 [P] [US2] Write unit test for answer evaluator (exact match,
      case-insensitive match, mismatch) in tests/unit/evaluator.test.ts
- [ ] T012 [P] [US2] Write unit test for session state transitions
      (currentIndex, correctCount, incorrectCount, isComplete) in
      tests/unit/session.test.ts
- [ ] T013 [P] [US2] Write unit test for CLI feedback formatting (correct,
      incorrect messages) in tests/unit/cli.test.ts

### Implementation for User Story 2

- [ ] T014 [US2] Implement answer evaluator (case-insensitive exact string
      comparison) in src/evaluator/evaluator.ts
- [ ] T015 [US2] Implement session orchestration (question cycling, answer
      checking, counter tracking) in src/session/session.ts
- [ ] T016 [US2] Implement CLI interaction loop (readline prompt, display
      question, capture answer, show feedback) in src/cli/cli.ts

**Checkpoint**: At this point, User Stories 1 AND 2 should both work
independently

---

## Phase 5: User Story 3 - Session Summary and Second Round (Priority: P2)

**Goal**: After completing all questions, see a summary. If any were wrong,
auto-start a second round with only the failed questions.

**Independent Test**: Answer some correctly and some incorrectly. Verify
summary counts match. Verify second round contains only failed questions.
Verify no third round after second round.

### Tests for User Story 3 ⚠️

> **Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T017 [P] [US3] Write unit test for SessionResult generation (summary
      counts, failedQuestions list) in tests/unit/session.test.ts
- [ ] T018 [P] [US3] Write unit test for second-round auto-start logic
      (all correct → exit, some incorrect → second round) in
      tests/unit/session.test.ts
- [ ] T019 [P] [US3] Write unit test for summary display formatting in
      tests/unit/cli.test.ts

### Implementation for User Story 3

- [ ] T020 [US3] Implement summary logic (SessionResult creation, display
      message) in src/session/session.ts
- [ ] T021 [US3] Implement second-round filtering and auto-start in
      src/session/session.ts
- [ ] T022 [US3] Implement summary display and second-round prompt in
      src/cli/cli.ts

**Checkpoint**: User Stories 1, 2, AND 3 should now all work independently

---

## Phase 6: User Story 4 - Early Exit During Session (Priority: P3)

**Goal**: User can type "exit" or press Ctrl+C to end the session early and
see a partial summary.

**Independent Test**: Start a session, type "exit" at the answer prompt, and
verify the session ends with a partial summary. Also test Ctrl+C.

### Tests for User Story 4 ⚠️

> **Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T023 [P] [US4] Write unit test for early exit (exit command detection)
      in tests/unit/session.test.ts
- [ ] T024 [P] [US4] Write unit test for partial summary generation in
      tests/unit/session.test.ts

### Implementation for User Story 4

- [ ] T025 [US4] Implement exit/quit command detection in
      src/session/session.ts
- [ ] T026 [US4] Implement partial summary display in src/cli/cli.ts
- [ ] T027 [US4] Handle Ctrl+SIGINT gracefully in src/cli/cli.ts

**Checkpoint**: All user stories should now be independently functional

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T028 [P] Write end-to-end integration test (full session flow) in
      tests/integration/cli.test.ts
- [ ] T029 [P] Write end-to-end integration test (second round flow) in
      tests/integration/cli.test.ts
- [ ] T030 [P] Write end-to-end integration test (error cases) in
      tests/integration/cli.test.ts
- [ ] T031 [P] Create example questions.md in project root with sample
      flashcards
- [ ] T032 [P] Update README.md with installation and usage instructions
- [ ] T033 Run full test suite and verify all tests pass

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user
  stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories proceed sequentially in priority order (P1 → P2 → P3)
  - US1 then US2 (US2 depends on US1 parser)
  - US3 depends on US2 (adds to session module)
  - US4 depends on US2 (adds to session module)

### User Story Dependencies

- **US1 (P1)**: Can start after Foundational — No dependencies on other
  stories
- **US2 (P1)**: Can start after Foundational — Depends on US1 parser and
  types
- **US3 (P2)**: Can start after Foundational — Depends on US2 evaluator and
  session
- **US4 (P3)**: Can start after Foundational — Depends on US2 session

### Within Each User Story

- Tests MUST be written and FAIL before implementation
- Models before services
- Services before endpoints
- Core implementation before integration

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel
- Tests within a story marked [P] can run in parallel
- Polish tasks marked [P] can run in parallel

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together:
Task: "Write unit test for Markdown parser (valid file) in tests/unit/parser.test.ts"
Task: "Write unit test for Markdown parser (error cases) in tests/unit/parser.test.ts"
Task: "Write unit test for CLI argument parsing in tests/unit/cli.test.ts"

# Launch all implementations for User Story 1 together:
# (Parser has no dependency on CLI, they only share types)
Task: "Implement Markdown parser in src/parser/markdown.ts"
Task: "Implement CLI entry point in src/cli/cli.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1 (load file + show first question)
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Parse file, show first question → MVP
3. Add User Story 2 → Full Q&A with feedback → Functional study tool
4. Add User Story 3 → Summary + second round → Full feature
5. Add User Story 4 → Early exit → Polish
6. Each story adds value without breaking previous stories

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that
  break independence
