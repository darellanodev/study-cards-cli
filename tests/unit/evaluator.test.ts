import { describe, it, expect } from 'vitest';
import { evaluateAnswer } from '../../src/evaluator/evaluator';

describe('evaluateAnswer', () => {
  it('should return true for an exact match', () => {
    expect(evaluateAnswer('Paris', 'Paris')).toBe(true);
  });

  it('should return true for a case-insensitive match', () => {
    expect(evaluateAnswer('Paris', 'paris')).toBe(true);
    expect(evaluateAnswer('Paris', 'PARIS')).toBe(true);
  });

  it('should return false for a mismatch', () => {
    expect(evaluateAnswer('Paris', 'London')).toBe(false);
  });

  it('should trim whitespace before comparing', () => {
    expect(evaluateAnswer('Paris', '  Paris  ')).toBe(true);
  });

  it('should handle numbers as strings', () => {
    expect(evaluateAnswer('4', '4')).toBe(true);
    expect(evaluateAnswer('4', '5')).toBe(false);
  });
});
