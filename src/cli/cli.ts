import * as fs from 'fs';
import * as readline from 'node:readline';
import { parseMarkdown } from '../parser/markdown.js';
import { createSession, getCurrentQuestion, answerCurrent, createSessionResult, shouldStartSecondRound, startSecondRound, isExitCommand } from '../session/session.js';
import type { Flashcard } from '../types.js';

export function parseArgs(args: string[]): string | null {
  if (args.length < 3) return null;
  return args[2] ?? null;
}

export function validateFile(filePath: string): string | null {
  try {
    fs.accessSync(filePath, fs.constants.R_OK);
    return null;
  } catch {
    return `File not found: ${filePath}`;
  }
}

export function formatCorrect(): string {
  return 'Correct!';
}

export function formatIncorrect(correctAnswer: string): string {
  return `Incorrect. The correct answer is: ${correctAnswer}`;
}

export function formatSummary(stats: { total: number; correct: number; incorrect: number }): string {
  return `Total: ${stats.total} | Correct: ${stats.correct} | Incorrect: ${stats.incorrect}`;
}

export async function run(args: string[]): Promise<number> {
  const filePath = parseArgs(args);
  if (!filePath) {
    console.error('Usage: study-cards <file-path>');
    return 1;
  }

  const error = validateFile(filePath);
  if (error) {
    console.error(error);
    return 1;
  }

  const content = fs.readFileSync(filePath, 'utf-8');
  const flashcards = parseMarkdown(content);

  if (flashcards.length === 0) {
    console.error('No questions found');
    return 2;
  }

  await runSession(flashcards);
  return 0;
}

async function runSession(flashcards: Flashcard[]): Promise<void> {
  let session = createSession(flashcards);

  for (let round = 1; round <= 2; round++) {
    while (!session.isComplete) {
      const question = getCurrentQuestion(session);
      if (question === null) break;

      const answer = await promptUser(question);

      if (isExitCommand(answer)) {
        const result = createSessionResult(session);
        console.log(formatSummary(result));
        return;
      }

      const feedback = answerCurrent(session, answer);
      if (!feedback) break;

      console.log(feedback.correct ? formatCorrect() : formatIncorrect(
        session.flashcards[session.currentIndex - 1]!.answer
      ));
    }

    const result = createSessionResult(session);
    console.log(formatSummary(result));

    if (round === 1 && shouldStartSecondRound(result)) {
      console.log(`Starting second round with ${result.failedQuestions.length} failed questions...`);
      session = startSecondRound(result);
    } else {
      break;
    }
  }
}

function promptUser(question: string): Promise<string> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    rl.on('SIGINT', () => {
      rl.close();
      resolve('exit');
    });

    rl.question(`Question: ${question}\nYour answer: `, (answer) => {
      rl.close();
      resolve(answer);
    });
  });
}

run(process.argv).catch((err) => {
  console.error(err);
  process.exit(1);
});
