import { describe, expect, it } from 'vitest';
import { validateStake } from './limits';

describe('stake limit', () => {
  it('accepts a stake within the limit', () => {
    expect(validateStake(20, 50)).toBeNull();
  });
  it('rejects a stake over the limit', () => {
    expect(validateStake(60, 50)).toMatch(/stake limit/);
  });
  it('rejects a stake under the minimum', () => {
    expect(validateStake(0.2, 50)).toMatch(/Minimum stake/);
  });
});
