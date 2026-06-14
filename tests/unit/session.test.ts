import { describe, it, expect } from 'vitest';
import { createSession, answerCurrent, getCurrentQuestion, isSessionComplete, createSessionResult, shouldStartSecondRound, startSecondRound, isExitCommand } from '../../src/session/session';
import type { Flashcard } from '../../src/types';

const sampleCards: Flashcard[] = [
  { question: 'Q1', answer: 'A1' },
  { question: 'Q2', answer: 'A2' },
  { question: 'Q3', answer: 'A3' },
];

describe('createSession', () => {
  it('should create a session with initial state', () => {
    const session = createSession(sampleCards);
    expect(session.round).toBe(1);
    expect(session.flashcards).toEqual(sampleCards);
    expect(session.currentIndex).toBe(0);
    expect(session.correctCount).toBe(0);
    expect(session.incorrectCount).toBe(0);
    expect(session.isComplete).toBe(false);
  });
});

describe('getCurrentQuestion', () => {
  it('should return the current question', () => {
    const session = createSession(sampleCards);
    expect(getCurrentQuestion(session)).toBe('Q1');
  });

  it('should return null when session is complete', () => {
    const session = createSession([]);
    expect(getCurrentQuestion(session)).toBeNull();
  });
});

describe('answerCurrent', () => {
  it('should increment correctCount on correct answer', () => {
    const session = createSession(sampleCards);
    const result = answerCurrent(session, 'A1')!;
    expect(result.correct).toBe(true);
    expect(session.currentIndex).toBe(1);
    expect(session.correctCount).toBe(1);
    expect(session.incorrectCount).toBe(0);
  });

  it('should increment incorrectCount on incorrect answer', () => {
    const session = createSession(sampleCards);
    const result = answerCurrent(session, 'Wrong')!;
    expect(result.correct).toBe(false);
    expect(session.currentIndex).toBe(1);
    expect(session.correctCount).toBe(0);
    expect(session.incorrectCount).toBe(1);
  });

  it('should do nothing when session is complete', () => {
    const session = createSession([]);
    const result = answerCurrent(session, 'anything');
    expect(result).toBeUndefined();
  });
});

describe('isSessionComplete', () => {
  it('should return false when there are remaining questions', () => {
    const session = createSession(sampleCards);
    expect(isSessionComplete(session)).toBe(false);
  });

  it('should return true after all questions are answered', () => {
    const session = createSession(sampleCards.slice(0, 1));
    answerCurrent(session, 'A1');
    expect(isSessionComplete(session)).toBe(true);
  });
});

describe('createSessionResult', () => {
  it('should generate correct result for completed round', () => {
    const session = createSession(sampleCards);
    answerCurrent(session, 'A1');
    answerCurrent(session, 'wrong');
    answerCurrent(session, 'A3');
    const result = createSessionResult(session);
    expect(result.round).toBe(1);
    expect(result.total).toBe(3);
    expect(result.correct).toBe(2);
    expect(result.incorrect).toBe(1);
    expect(result.failedQuestions).toHaveLength(1);
    expect(result.failedQuestions[0]).toEqual({ question: 'Q2', answer: 'A2' });
  });

  it('should have empty failedQuestions when all correct', () => {
    const session = createSession(sampleCards);
    answerCurrent(session, 'A1');
    answerCurrent(session, 'A2');
    answerCurrent(session, 'A3');
    const result = createSessionResult(session);
    expect(result.failedQuestions).toHaveLength(0);
  });
});

describe('shouldStartSecondRound', () => {
  it('should return true when there are failed questions in round 1', () => {
    const session = createSession(sampleCards);
    answerCurrent(session, 'wrong');
    answerCurrent(session, 'wrong');
    answerCurrent(session, 'wrong');
    const result = createSessionResult(session);
    expect(shouldStartSecondRound(result)).toBe(true);
  });

  it('should return false when all correct in round 1', () => {
    const session = createSession(sampleCards);
    answerCurrent(session, 'A1');
    answerCurrent(session, 'A2');
    answerCurrent(session, 'A3');
    const result = createSessionResult(session);
    expect(shouldStartSecondRound(result)).toBe(false);
  });

  it('should return false for round 2 regardless of failures', () => {
    const session = createSession(sampleCards);
    answerCurrent(session, 'wrong');
    answerCurrent(session, 'wrong');
    answerCurrent(session, 'wrong');
    const result = createSessionResult(session);
    expect(shouldStartSecondRound(result)).toBe(true);

    const round2 = startSecondRound(result);
    answerCurrent(round2, 'wrong');
    answerCurrent(round2, 'wrong');
    answerCurrent(round2, 'wrong');
    const round2Result = createSessionResult(round2);
    expect(shouldStartSecondRound(round2Result)).toBe(false);
  });
});

describe('isExitCommand', () => {
  it('should return true for "exit"', () => {
    expect(isExitCommand('exit')).toBe(true);
  });

  it('should return true for "quit"', () => {
    expect(isExitCommand('quit')).toBe(true);
  });

  it('should be case-insensitive', () => {
    expect(isExitCommand('Exit')).toBe(true);
    expect(isExitCommand('QUIT')).toBe(true);
  });

  it('should return false for other input', () => {
    expect(isExitCommand('Paris')).toBe(false);
  });

  it('should trim whitespace', () => {
    expect(isExitCommand('  exit  ')).toBe(true);
  });
});

describe('partial summary for early exit', () => {
  it('should generate correct result for incomplete session', () => {
    const session = createSession(sampleCards);
    answerCurrent(session, 'A1');
    answerCurrent(session, 'wrong');
    const result = createSessionResult(session);
    expect(result.total).toBe(3);
    expect(result.correct).toBe(1);
    expect(result.incorrect).toBe(1);
    expect(result.failedQuestions).toHaveLength(1);
  });
});
