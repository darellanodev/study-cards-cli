import { describe, it, expect } from 'vitest';
import { parseMarkdown } from '../../src/parser/markdown';
import { createSession, answerCurrent, createSessionResult } from '../../src/session/session';

const sampleContent = `# Geography

## Capital of France?
Paris

## Largest continent?
Asia
`;

describe('CLI Integration', () => {
  it('should parse markdown and run a session end-to-end', () => {
    const flashcards = parseMarkdown(sampleContent);
    expect(flashcards).toHaveLength(2);
    expect(flashcards[0]).toEqual({ question: 'Capital of France?', answer: 'Paris' });
    expect(flashcards[1]).toEqual({ question: 'Largest continent?', answer: 'Asia' });

    const session = createSession(flashcards);
    expect(answerCurrent(session, 'Paris')!.correct).toBe(true);
    expect(answerCurrent(session, 'Europe')!.correct).toBe(false);

    const result = createSessionResult(session);
    expect(result.total).toBe(2);
    expect(result.correct).toBe(1);
    expect(result.incorrect).toBe(1);
  });

  it('should produce empty array for content without headings', () => {
    expect(parseMarkdown('Just some text')).toEqual([]);
  });

  it('should handle empty content', () => {
    expect(parseMarkdown('')).toEqual([]);
  });
});
