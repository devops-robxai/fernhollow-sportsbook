import { describe, expect, it } from 'vitest';
import { formatOdds, toFractional } from './odds';

describe('odds formatting', () => {
  it('shows decimal odds to 2 places', () => {
    expect(formatOdds(2.5, 'decimal')).toBe('2.50');
  });
  it('converts common prices to fractions', () => {
    expect(toFractional(2.5)).toBe('3/2');
    expect(toFractional(2.0)).toBe('1/1');
    expect(toFractional(1.5)).toBe('1/2');
    expect(toFractional(4.0)).toBe('3/1');
  });
});
