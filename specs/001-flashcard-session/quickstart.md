# Quickstart: Interactive Flashcard Study Session

## Prerequisites

- Node.js 18+ installed
- TypeScript 5.x
- Vitest (for running tests)

## Setup

```bash
# Install dependencies
npm install

# Build the project
npm run build
```

## Validation Scenarios

### Scenario 1: Successful study session with all correct answers

1. Create a test file `test-questions.md`:
   ```markdown
   ## What is the capital of France?
   Paris

   ## What is 2 + 2?
   4
   ```

2. Run:
   ```bash
   node dist/cli.js test-questions.md
   ```

3. Expected outcome:
   - First question displayed: "What is the capital of France?"
   - Type "Paris" → "Correct!"
   - Second question displayed: "What is 2 + 2?"
   - Type "4" → "Correct!"
   - Summary shown: "Total: 2 | Correct: 2 | Incorrect: 0"
   - Session exits (no second round)

### Scenario 2: Second round for incorrect answers

1. Use the same `test-questions.md`
2. Run:
   ```bash
   node dist/cli.js test-questions.md
   ```
3. Answer first question incorrectly (e.g., "London")
4. Expected outcome:
   - "Incorrect. The correct answer is: Paris"
   - Second question displayed
   - Answer second question correctly
   - Summary: "Total: 2 | Correct: 1 | Incorrect: 1"
   - "Starting second round with 1 failed questions..."
   - Only the first question is shown again
   - After answering, final summary shown
   - Session exits

### Scenario 3: Error handling — file not found

```bash
node dist/cli.js nonexistent.md
```

Expected: Error message on stderr, exit code 1

### Scenario 4: Empty file

```bash
node dist/cli.js empty.md
```

Expected: "No questions found" message, exit code 2

## Running Tests

```bash
npm test
# or
npx vitest run
```
