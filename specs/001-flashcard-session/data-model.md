# Data Model: Interactive Flashcard Study Session

## Entities

### Flashcard

A single question-answer pair parsed from the Markdown file.

| Field    | Type   | Description                        | Validation                    |
|----------|--------|------------------------------------|-------------------------------|
| question | string | The question text (from `##` heading) | Non-empty after trim          |
| answer   | string | The correct answer text            | Non-empty after trim          |

Parsed in order of appearance in the file. No unique ID required —
position in the array serves as identity during a session.

### SessionState

Tracks the progress of a study session.

| Field          | Type        | Description                                     |
|----------------|-------------|-------------------------------------------------|
| round          | 1 \| 2      | Current round number (1 = first, 2 = second)    |
| flashcards     | Flashcard[] | Questions for the current round                 |
| currentIndex   | number      | Index of the currently displayed flashcard      |
| correctCount   | number      | Total correct answers in this round             |
| incorrectCount | number      | Total incorrect answers in this round           |
| isComplete     | boolean     | True when all questions in the round answered   |

### SessionResult

Returned when a round finishes.

| Field          | Type        | Description                             |
|----------------|-------------|-----------------------------------------|
| round          | 1 \| 2      | Which round just completed               |
| total          | number      | Questions presented in this round        |
| correct        | number      | Correct answers in this round            |
| incorrect      | number      | Incorrect answers in this round          |
| failedQuestions| Flashcard[] | Questions answered incorrectly (empty if all correct) |

## State Transitions

```
Idle → Loading → Ready → Round1 → Summary1
                                  ↙          ↘
                    (all correct)       (has incorrect)
                          ↓                   ↓
                        Exit              Round2 → Summary2 → Exit
```

## Validation Rules

- Flashcard question MUST be non-empty after trimming whitespace
- Flashcard answer MUST be non-empty after trimming whitespace
- Invalid flashcards (empty question or answer) MUST be skipped with a
  warning, not cause a crash
- Session with zero valid flashcards → exit with "No questions found"
- Session.currentIndex MUST never exceed flashcards.length - 1
