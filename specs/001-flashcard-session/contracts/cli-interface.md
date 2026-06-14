# CLI Interface Contract: study-cards

## Command Signature

```
study-cards <file-path>
```

- `<file-path>`: Path to a Markdown file containing flashcards
  (required). Relative and absolute paths supported.

## Exit Codes

| Code | Meaning                       |
|------|-------------------------------|
| 0    | Session completed normally     |
| 1    | File not found or unreadable  |
| 2    | No valid questions found in file |

## I/O Protocol

### stdin (user input)

- Line of text followed by Enter (answer to current question)
- `exit` or `quit` — terminates session early

### stdout (application output)

- Question prompt
- Feedback: "Correct!" or "Incorrect. The correct answer is: <answer>"
- Summary: "Total: N | Correct: N | Incorrect: N"
- "Starting second round with N failed questions..." (if applicable)

### stderr (error output)

- Error messages for: file not found, file unreadable, invalid format warnings

## Markdown File Contract

### Format

```markdown
## <question text>
<answer text (may span multiple lines)>

## <next question>
<next answer>
```

### Rules

- Question MUST be a level-2 Markdown heading (`## `)
- Answer is the text following the heading until the next `##` heading
  or end-of-file
- Leading/trailing whitespace in answers is trimmed
- Empty questions or answers are skipped with a warning to stderr
- Lines inside answers are preserved but trailing newlines trimmed
- Non-heading content before the first `##` heading is ignored

### Example

```markdown
## What is the capital of France?
Paris

## What is 2 + 2?
4
```
