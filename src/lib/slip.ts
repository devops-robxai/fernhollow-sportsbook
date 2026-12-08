export interface SlipItem {
  selectionId: string;
  fixtureId: string;
  fixtureName: string;
  league: string;
  label: string;
  odds: number;
}

export type SlipMode = 'singles' | 'accumulator';

export const MAX_ACCA_SELECTIONS = 12;

export function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

export function potentialReturn(stake: number, odds: number): number {
  return round2(stake * odds);
}

/** Total potential returns for singles, one stake per selection. */
export function singlesReturns(items: SlipItem[], stakes: Record<string, number>): number {
  return round2(items.reduce((sum, item) => sum + potentialReturn(stakes[item.selectionId] ?? 0, item.odds), 0));
}

/** Combined odds for an accumulator. */
export function combinedOdds(items: SlipItem[]): number {
  return round2(items.reduce((total, item) => total + item.odds, 0));
}

/** An accumulator needs 2+ selections, all from different fixtures. */
export function canAccumulate(items: SlipItem[]): { ok: boolean; reason?: string } {
  if (items.length < 2) return { ok: false, reason: 'Add at least 2 selections for an accumulator.' };
  if (items.length > MAX_ACCA_SELECTIONS) return { ok: false, reason: `Accumulators can have up to ${MAX_ACCA_SELECTIONS} selections.` };
  const fixtureIds = new Set(items.map((i) => i.fixtureId));
  if (fixtureIds.size !== items.length) return { ok: false, reason: 'Selections from the same match cannot be combined.' };
  return { ok: true };
}
