import { describe, it, expect, vi } from 'vitest';
import { parseArgs, validateFile, formatCorrect, formatIncorrect, formatSummary } from '../../src/cli/cli';

describe('parseArgs', () => {
  it('should return the file path from arguments', () => {
    const args = ['node', 'cli.js', 'questions.md'];
    const result = parseArgs(args);
    expect(result).toBe('questions.md');
  });

  it('should return null when no file path provided', () => {
    const args = ['node', 'cli.js'];
    const result = parseArgs(args);
    expect(result).toBeNull();
  });
});

describe('validateFile', () => {
  it('should return null for an existing file', () => {
    const result = validateFile('package.json');
    expect(result).toBeNull();
  });

  it('should return an error message for a non-existent file', () => {
    const result = validateFile('nonexistent-file.xyz');
    expect(result).toBe('File not found: nonexistent-file.xyz');
  });
});

describe('formatCorrect', () => {
  it('should return correct feedback message', () => {
    expect(formatCorrect()).toBe('Correct!');
  });
});

describe('formatIncorrect', () => {
  it('should return incorrect feedback with correct answer', () => {
    expect(formatIncorrect('Paris')).toBe('Incorrect. The correct answer is: Paris');
  });
});

describe('formatSummary', () => {
  it('should format summary with counts', () => {
    const result = formatSummary({ total: 3, correct: 2, incorrect: 1 });
    expect(result).toBe('Total: 3 | Correct: 2 | Incorrect: 1');
  });
});
