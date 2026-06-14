import { evaluateAnswer } from '../evaluator/evaluator.js';
import type { Flashcard, SessionResult, SessionState } from '../types.js';

export function createSession(flashcards: Flashcard[]): SessionState {
  return {
    round: 1,
    flashcards,
    currentIndex: 0,
    correctCount: 0,
    incorrectCount: 0,
    isComplete: flashcards.length === 0,
    failedQuestions: [],
  };
}

export function getCurrentQuestion(session: SessionState): string | null {
  if (session.isComplete) return null;
  return session.flashcards[session.currentIndex]!.question;
}

export function answerCurrent(session: SessionState, answer: string): { correct: boolean } | undefined {
  if (session.isComplete) return undefined;

  const currentCard = session.flashcards[session.currentIndex]!;
  const correct = evaluateAnswer(currentCard.answer, answer);

  if (correct) {
    session.correctCount++;
  } else {
    session.incorrectCount++;
    session.failedQuestions.push(currentCard);
  }

  session.currentIndex++;

  if (session.currentIndex >= session.flashcards.length) {
    session.isComplete = true;
  }

  return { correct };
}

export function isSessionComplete(session: SessionState): boolean {
  return session.isComplete;
}

export function createSessionResult(session: SessionState): SessionResult {
  return {
    round: session.round,
    total: session.flashcards.length,
    correct: session.correctCount,
    incorrect: session.incorrectCount,
    failedQuestions: [...session.failedQuestions],
  };
}

export function shouldStartSecondRound(result: SessionResult): boolean {
  return result.failedQuestions.length > 0 && result.round === 1;
}

export function startSecondRound(result: SessionResult): SessionState {
  return {
    round: 2,
    flashcards: result.failedQuestions,
    currentIndex: 0,
    correctCount: 0,
    incorrectCount: 0,
    isComplete: result.failedQuestions.length === 0,
    failedQuestions: [],
  };
}

export function isExitCommand(input: string): boolean {
  return ['exit', 'quit'].includes(input.trim().toLowerCase());
}
