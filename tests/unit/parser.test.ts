import { describe, it, expect } from 'vitest';
import { parseMarkdown } from '../../src/parser/markdown';

describe('parseMarkdown', () => {
  it('should parse a valid file with multiple flashcards', () => {
    const content = `## What is the capital of France?
Paris

## What is 2 + 2?
4

## What is the color of the sky?
Blue
`;
    const flashcards = parseMarkdown(content);
    expect(flashcards).toHaveLength(3);
    expect(flashcards[0]).toEqual({ question: 'What is the capital of France?', answer: 'Paris' });
    expect(flashcards[1]).toEqual({ question: 'What is 2 + 2?', answer: '4' });
    expect(flashcards[2]).toEqual({ question: 'What is the color of the sky?', answer: 'Blue' });
  });

  it('should return an empty array for empty content', () => {
    const flashcards = parseMarkdown('');
    expect(flashcards).toHaveLength(0);
  });

  it('should return an empty array for content with no headings', () => {
    const content = 'Some random text without headings';
    const flashcards = parseMarkdown(content);
    expect(flashcards).toHaveLength(0);
  });

  it('should skip flashcards with empty questions', () => {
    const content = `##
Answer without question

## Valid question?
Valid answer
`;
    const flashcards = parseMarkdown(content);
    expect(flashcards).toHaveLength(1);
    expect(flashcards[0]?.question).toBe('Valid question?');
  });

  it('should skip flashcards with empty answers', () => {
    const content = `## Question with no answer?

## Another question?
Another answer
`;
    const flashcards = parseMarkdown(content);
    expect(flashcards).toHaveLength(1);
    expect(flashcards[0]?.question).toBe('Another question?');
  });

  it('should trim whitespace from questions and answers', () => {
    const content = `##  Spaced question  ?
  spaced answer  
`;
    const flashcards = parseMarkdown(content);
    expect(flashcards).toHaveLength(1);
    expect(flashcards[0]?.question).toBe('Spaced question  ?');
    expect(flashcards[0]?.answer).toBe('spaced answer');
  });

  it('should handle multi-line answers', () => {
    const content = `## Multi-line answer
First line
Second line
Third line
`;
    const flashcards = parseMarkdown(content);
    expect(flashcards).toHaveLength(1);
    expect(flashcards[0]?.answer).toBe('First line\nSecond line\nThird line');
  });

  it('should ignore content before the first heading', () => {
    const content = `This is preamble text that should be ignored.

## First question?
First answer
`;
    const flashcards = parseMarkdown(content);
    expect(flashcards).toHaveLength(1);
    expect(flashcards[0]?.question).toBe('First question?');
  });
});
