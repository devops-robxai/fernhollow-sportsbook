// Responsible gambling: a per-bet stake limit the customer sets themselves.

export const MIN_STAKE = 0.5;
export const DEFAULT_STAKE_LIMIT = 50;
const KEY = 'fh.stakeLimit';

export function validateStake(stake: number, limit: number): string | null {
  if (!Number.isFinite(stake) || stake <= 0) return 'Enter a stake.';
  if (stake < MIN_STAKE) return `Minimum stake is €${MIN_STAKE.toFixed(2)}.`;
  if (stake > limit) return `This is over your €${limit.toFixed(2)} stake limit. You can change it in Limits.`;
  return null;
}

export function loadStakeLimit(): number {
  if (typeof localStorage === 'undefined') return DEFAULT_STAKE_LIMIT;
  const raw = Number(localStorage.getItem(KEY));
  return raw > 0 ? raw : DEFAULT_STAKE_LIMIT;
}

export function saveStakeLimit(limit: number): void {
  if (typeof localStorage !== 'undefined') localStorage.setItem(KEY, String(limit));
}

export function clearStakeLimit(): void {
  if (typeof localStorage !== 'undefined') localStorage.removeItem(KEY);
}
