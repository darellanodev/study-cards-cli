# Feature Specification: Interactive Flashcard Study Session

**Feature Directory**: `specs/001-flashcard-session`

**Created**: 2026-06-14

**Status**: Draft

**Input**: User description: "Crear una aplicación CLI minimalista llamada study-cards-cli para practicar flashcards desde terminal usando archivos Markdown..."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Load Questions and Start Session (Priority: P1)

The user runs the application providing a Markdown file path. The system
loads the file, parses all question-answer pairs, and presents the first
question in the terminal.

**Why this priority**: Without loading questions, no study session can
begin. This is the foundation of the entire feature.

**Independent Test**: Can be fully tested by running the CLI with a
valid `questions.md` file and verifying the first question is displayed
in the terminal.

**Acceptance Scenarios**:

1. **Given** a valid `questions.md` file with 3 flashcard entries,
   **When** the user runs `study-cards questions.md`, **Then** the
   system displays the first question and waits for user input.
2. **Given** a non-existent file path, **When** the user runs
   `study-cards nonexistent.md`, **Then** the system displays a
   descriptive error message and exits with a non-zero code.
3. **Given** an empty file, **When** the user runs
   `study-cards empty.md`, **Then** the system displays a message
   "No questions found" and exits.

---

### User Story 2 - Answer Questions with Feedback (Priority: P1)

The user sees a question, types their answer, presses Enter, and
receives immediate feedback indicating whether the answer was correct or
incorrect. The system then advances to the next question.

**Why this priority**: The core interaction loop — answer → feedback →
next — is the heart of the study experience.

**Independent Test**: Can be fully tested by providing known answers
and verifying the system responds with correct/incorrect feedback
after each input.

**Acceptance Scenarios**:

1. **Given** the system has loaded a flashcard with question Q and
   answer A, **When** the user types "A" and presses Enter, **Then**
   the system displays "Correct!" and advances to the next question.
2. **Given** the system has loaded a flashcard with question Q and
   answer A, **When** the user types "B" (different from A) and presses
   Enter, **Then** the system displays "Incorrect. The correct answer
   is: A" and advances to the next question.
3. **Given** the last question in the session has been answered,
   **When** the user provides the final answer, **Then** the system
   shows feedback and proceeds to the summary (not another question).

---

### User Story 3 - Session Summary and Second Round (Priority: P2)

After the user has answered all questions, the system shows a summary
with total questions, correct count, and incorrect count. If any
answers were incorrect, the system automatically starts a second round
using only the incorrectly answered questions.

**Why this priority**: The second round reinforces weak areas, but
the summary alone already provides value. This is P2 because basic
session completion (story 2) already delivers an MVP.

**Independent Test**: Can be fully tested by answering some questions
correctly and some incorrectly, then verifying the summary counts
match and the second round contains only the failed questions.

**Acceptance Scenarios**:

1. **Given** 5 questions with 3 correct and 2 incorrect answers,
   **When** the first round ends, **Then** the system displays a
   summary: "Total: 5 | Correct: 3 | Incorrect: 2".
2. **Given** the summary shows 2 incorrect answers, **When** the
   summary is displayed, **Then** the system automatically starts a
   second round with exactly those 2 questions.
3. **Given** all 5 answers are correct in the first round, **When**
   the first round ends, **Then** the system displays the summary
   and exits (no second round).
4. **Given** a second round with 2 questions, **When** those 2 are
   answered, **Then** the system displays a final summary and exits
   (no third round).

---

### User Story 4 - Early Exit During Session (Priority: P3)

The user may want to stop the study session before completing all
questions. The system allows exiting at any prompt and shows a partial
summary.

**Why this priority**: Graceful exit is a nice-to-have for usability,
but a session that forces completion still delivers the core value.

**Independent Test**: Can be tested by starting a session, typing a
quit command (e.g., "exit"), and verifying the partial summary is
shown and the session ends.

**Acceptance Scenarios**:

1. **Given** an ongoing session with questions remaining, **When** the
   user types "exit" at the answer prompt, **Then** the system displays
   a partial summary (answered so far) and exits.
2. **Given** an ongoing session, **When** the user presses Ctrl+C,
   **Then** the system exits gracefully (summary optional).

---

### Edge Cases

- Empty questions.md file — system reports "No questions found"
- Malformed Markdown (e.g., question without answer, unexpected
  formatting) — system skips problematic entries with a warning and
  continues with valid ones
- Single question in file — session proceeds normally with one Q&A
- All answers correct in first round — summary shown, exits (no
  second round)
- All answers incorrect in first round — second round includes all
  questions
- Questions with very long answers (multi-line) — system handles by
  treating the entire content between headings as the answer
- Duplicate question text — treated as separate flashcards
- File with no headings — system reports "No questions found"

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST accept a file path as a command-line argument
  and load the specified Markdown file.
- **FR-002**: System MUST parse the Markdown file and extract
  question-answer pairs using the convention: level-2 headings (`##`)
  as questions and the text between headings as answers.
- **FR-003**: System MUST validate the loaded file — if the file does
  not exist, display an error and exit with a non-zero code.
- **FR-004**: System MUST validate that at least one valid
  question-answer pair was found — if none found, display a message
  and exit.
- **FR-005**: System MUST present one question at a time in the
  terminal and wait for user text input.
- **FR-006**: System MUST compare the user's text input against the
  correct answer using case-insensitive exact match.
- **FR-007**: System MUST provide immediate feedback: "Correct!" on
  match, or "Incorrect. The correct answer is: [answer]" on mismatch.
- **FR-008**: System MUST track counts of total, correct, and
  incorrect answers throughout the session.
- **FR-009**: After completing all questions in a round, System MUST
  display a summary: total questions, correct count, incorrect count.
- **FR-010**: If any answers were incorrect in a round, System MUST
  automatically start a second round containing only the incorrectly
  answered questions.
- **FR-011**: System MUST exit after the second round completes
  (whether or not those answers were correct).
- **FR-012**: System MUST support an "exit" command that terminates
  the session early and shows a partial summary.

### Key Entities

- **Flashcard**: A single question-answer pair. Attributes: question
  text, answer text. Parsed from Markdown.
- **Session**: The current study session state. Tracks: the list of
  flashcards for the current round, current question index, correct
  count, incorrect count, and whether it is the first or second round.
  The session is ephemeral (in-memory, not persisted).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A user can complete a full study session (load, answer
  all questions, see summary) in under 2 minutes for 10 questions.
- **SC-002**: 100% of valid flashcards from the input file are
  presented during a session.
- **SC-003**: The summary counts (total, correct, incorrect) always
  match the actual answers given by the user.
- **SC-004**: After an incorrect answer, the system provides feedback
  in under 1 second.
- **SC-005**: A second round (when triggered) contains exactly the
  questions that were answered incorrectly in the first round, no
  more, no less.

## Assumptions

- CLI is the only interface — no GUI, no web, no mobile.
- Single user per terminal session — no multi-user or auth support.
- The user provides the file path as a command-line argument.
- Answer matching is case-insensitive exact string comparison. This
  works well for factual answers (e.g., capitals, definitions).
- The Markdown file uses the following convention:
  - `## Question text` for each question heading
  - The answer is the text between one heading and the next (or end
    of file)
  - Leading/trailing whitespace in answers is trimmed
  - Multi-line answers are supported
- The user runs the command from a terminal with standard input/output.
- No internet connection is required — everything runs locally.
- The application is installed as a global Node.js CLI tool or run via
  `npx`.
