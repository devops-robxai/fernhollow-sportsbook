export type OddsFormat = 'decimal' | 'fractional';

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

/** Decimal odds to a UK-style fraction, e.g. 2.5 -> "3/2", 2.0 -> "1/1". */
export function toFractional(decimal: number): string {
  const numerator = Math.round((decimal - 1) * 100);
  const denominator = 100;
  const d = gcd(numerator, denominator);
  return `${numerator / d}/${denominator / d}`;
}

export function formatOdds(decimal: number, format: OddsFormat): string {
  return format === 'fractional' ? toFractional(decimal) : decimal.toFixed(2);
}
