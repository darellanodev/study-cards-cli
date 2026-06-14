import type { Flashcard } from '../types.js';

export function parseMarkdown(content: string): Flashcard[] {
  const flashcards: Flashcard[] = [];
  const lines = content.split('\n');
  let currentQuestion: string | null = null;
  let currentAnswerLines: string[] = [];

  for (const line of lines) {
    const headingMatch = line.match(/^## (.+)$/);
    if (headingMatch) {
      if (currentQuestion !== null) {
        flushCard();
      }
      currentQuestion = headingMatch[1]?.trim() ?? null;
      currentAnswerLines = [];
    } else if (currentQuestion !== null) {
      currentAnswerLines.push(line);
    }
  }

  if (currentQuestion !== null) {
    flushCard();
  }

  return flashcards;

  function flushCard() {
    if (currentQuestion === null) return;
    const answer = trimAnswer(currentAnswerLines);
    if (currentQuestion.length > 0 && answer.length > 0) {
      flashcards.push({ question: currentQuestion, answer });
    }
    currentQuestion = null;
    currentAnswerLines = [];
  }
}

function trimAnswer(lines: string[]): string {
  return lines.join('\n').trim();
}
