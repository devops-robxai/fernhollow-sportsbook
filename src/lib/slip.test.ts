import { describe, expect, it } from 'vitest';
import { canAccumulate, potentialReturn, singlesReturns, type SlipItem } from './slip';

const item = (selectionId: string, fixtureId: string, odds: number): SlipItem => ({
  selectionId,
  fixtureId,
  fixtureName: 'A v B',
  league: 'Test League',
  label: 'A',
  odds,
});

describe('bet slip', () => {
  it('calculates a single return', () => {
    expect(potentialReturn(10, 2.3)).toBe(23);
  });
  it('adds up singles returns', () => {
    const items = [item('s1', 'f1', 2.0), item('s2', 'f2', 3.0)];
    expect(singlesReturns(items, { s1: 5, s2: 10 })).toBe(40);
  });
  it('blocks accumulators with two selections from the same match', () => {
    expect(canAccumulate([item('s1', 'f1', 2), item('s2', 'f1', 3)]).ok).toBe(false);
  });
  it('allows accumulators across different matches', () => {
    expect(canAccumulate([item('s1', 'f1', 2), item('s2', 'f2', 3)]).ok).toBe(true);
  });
});
