export interface Bet {
  id: string;
  placedAt: string; // ISO timestamp
  type: 'single' | 'accumulator';
  selections: string;
  leagues: string;
  stake: number;
  odds: number;
  potentialReturn: number;
  status: 'Open' | 'Won' | 'Lost';
}

export type NewBet = Omit<Bet, 'id' | 'placedAt' | 'status'>;

const KEY = 'fh.bets';

export function loadBets(): Bet[] {
  if (typeof localStorage === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]') as Bet[];
  } catch {
    return [];
  }
}

export function saveBets(bets: Bet[]): void {
  if (typeof localStorage !== 'undefined') localStorage.setItem(KEY, JSON.stringify(bets));
}

export function clearBets(): void {
  if (typeof localStorage !== 'undefined') localStorage.removeItem(KEY);
}

/** Mocked bet placement: no network, just a short delay. */
export function placeBets(newBets: NewBet[]): Promise<Bet[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const now = new Date().toISOString();
      resolve(newBets.map((b, i) => ({ ...b, id: `FH-${Date.now().toString(36)}-${i}`, placedAt: now, status: 'Open' })));
    }, 600);
  });
}
