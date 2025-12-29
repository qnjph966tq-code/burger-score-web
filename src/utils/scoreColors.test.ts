import { describe, it, expect } from 'vitest';
import { getScoreBackgroundColor } from './scoreColors';

describe('getScoreBackgroundColor', () => {
  describe('score ranges', () => {
    it('returns pale red for scores 1 to less than 2', () => {
      expect(getScoreBackgroundColor(1)).toBe('#fee2e2');
      expect(getScoreBackgroundColor(1.0)).toBe('#fee2e2');
      expect(getScoreBackgroundColor(1.5)).toBe('#fee2e2');
      expect(getScoreBackgroundColor(1.9)).toBe('#fee2e2');
    });

    it('returns pale orange for scores 2 to less than 3', () => {
      expect(getScoreBackgroundColor(2)).toBe('#fed7aa');
      expect(getScoreBackgroundColor(2.0)).toBe('#fed7aa');
      expect(getScoreBackgroundColor(2.5)).toBe('#fed7aa');
      expect(getScoreBackgroundColor(2.9)).toBe('#fed7aa');
    });

    it('returns pale yellow for scores 3 to less than 4', () => {
      expect(getScoreBackgroundColor(3)).toBe('#fef3c7');
      expect(getScoreBackgroundColor(3.0)).toBe('#fef3c7');
      expect(getScoreBackgroundColor(3.5)).toBe('#fef3c7');
      expect(getScoreBackgroundColor(3.9)).toBe('#fef3c7');
    });

    it('returns pale green for scores 4 to 5', () => {
      expect(getScoreBackgroundColor(4)).toBe('#d1fae5');
      expect(getScoreBackgroundColor(4.0)).toBe('#d1fae5');
      expect(getScoreBackgroundColor(4.5)).toBe('#d1fae5');
      expect(getScoreBackgroundColor(5)).toBe('#d1fae5');
      expect(getScoreBackgroundColor(5.0)).toBe('#d1fae5');
    });
  });

  describe('boundary values', () => {
    it('handles exact boundary values correctly', () => {
      expect(getScoreBackgroundColor(1)).toBe('#fee2e2'); // Lower bound of red
      expect(getScoreBackgroundColor(2)).toBe('#fed7aa'); // Lower bound of orange
      expect(getScoreBackgroundColor(3)).toBe('#fef3c7'); // Lower bound of yellow
      expect(getScoreBackgroundColor(4)).toBe('#d1fae5'); // Lower bound of green
      expect(getScoreBackgroundColor(5)).toBe('#d1fae5'); // Upper bound of green
    });

    it('handles values just below boundaries', () => {
      expect(getScoreBackgroundColor(1.99)).toBe('#fee2e2'); // Just below 2
      expect(getScoreBackgroundColor(2.99)).toBe('#fed7aa'); // Just below 3
      expect(getScoreBackgroundColor(3.99)).toBe('#fef3c7'); // Just below 4
    });
  });

  describe('string inputs', () => {
    it('parses numeric strings correctly', () => {
      expect(getScoreBackgroundColor('1')).toBe('#fee2e2');
      expect(getScoreBackgroundColor('1.5')).toBe('#fee2e2');
      expect(getScoreBackgroundColor('2')).toBe('#fed7aa');
      expect(getScoreBackgroundColor('2.5')).toBe('#fed7aa');
      expect(getScoreBackgroundColor('3')).toBe('#fef3c7');
      expect(getScoreBackgroundColor('3.5')).toBe('#fef3c7');
      expect(getScoreBackgroundColor('4')).toBe('#d1fae5');
      expect(getScoreBackgroundColor('4.5')).toBe('#d1fae5');
      expect(getScoreBackgroundColor('5')).toBe('#d1fae5');
    });

    it('handles decimal string inputs', () => {
      expect(getScoreBackgroundColor('1.9')).toBe('#fee2e2');
      expect(getScoreBackgroundColor('2.9')).toBe('#fed7aa');
      expect(getScoreBackgroundColor('3.9')).toBe('#fef3c7');
      expect(getScoreBackgroundColor('4.9')).toBe('#d1fae5');
    });
  });

  describe('invalid inputs', () => {
    it('returns default gray for NaN', () => {
      expect(getScoreBackgroundColor(NaN)).toBe('#ecf0f1');
    });

    it('returns default gray for non-numeric strings', () => {
      expect(getScoreBackgroundColor('invalid')).toBe('#ecf0f1');
      expect(getScoreBackgroundColor('abc')).toBe('#ecf0f1');
      expect(getScoreBackgroundColor('')).toBe('#ecf0f1');
      expect(getScoreBackgroundColor('not a number')).toBe('#ecf0f1');
    });

    it('returns default gray for scores outside 1-5 range', () => {
      expect(getScoreBackgroundColor(0)).toBe('#ecf0f1');
      expect(getScoreBackgroundColor(-1)).toBe('#ecf0f1');
      expect(getScoreBackgroundColor(6)).toBe('#ecf0f1');
      expect(getScoreBackgroundColor(10)).toBe('#ecf0f1');
      expect(getScoreBackgroundColor(0.5)).toBe('#ecf0f1');
      expect(getScoreBackgroundColor(5.1)).toBe('#ecf0f1');
    });

    it('handles string inputs outside range', () => {
      expect(getScoreBackgroundColor('0')).toBe('#ecf0f1');
      expect(getScoreBackgroundColor('6')).toBe('#ecf0f1');
      expect(getScoreBackgroundColor('-1')).toBe('#ecf0f1');
    });
  });

  describe('edge cases', () => {
    it('handles very small decimal values', () => {
      expect(getScoreBackgroundColor(1.1)).toBe('#fee2e2');
      expect(getScoreBackgroundColor(1.01)).toBe('#fee2e2');
      expect(getScoreBackgroundColor(2.1)).toBe('#fed7aa');
      expect(getScoreBackgroundColor(3.1)).toBe('#fef3c7');
      expect(getScoreBackgroundColor(4.1)).toBe('#d1fae5');
    });

    it('handles values very close to boundaries', () => {
      expect(getScoreBackgroundColor(1.999)).toBe('#fee2e2');
      expect(getScoreBackgroundColor(2.999)).toBe('#fed7aa');
      expect(getScoreBackgroundColor(3.999)).toBe('#fef3c7');
    });
  });
});
