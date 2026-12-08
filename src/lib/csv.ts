import type { Bet } from './bets';

const HEADER = ['Placed', 'Bet ID', 'Type', 'Selections', 'Leagues', 'Stake', 'Odds', 'Potential Return', 'Status'];

export function betsToCsv(bets: Bet[]): string {
  const rows = bets.map((b) => [
    b.placedAt,
    b.id,
    b.type,
    b.selections,
    b.leagues,
    b.stake.toFixed(2),
    b.odds.toFixed(2),
    b.potentialReturn.toFixed(2),
    b.status,
  ]);
  return [HEADER, ...rows].map((row) => row.join(',')).join('\n');
}

export function downloadCsv(bets: Bet[]): void {
  const blob = new Blob([betsToCsv(bets)], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'fernhollow-bet-history.csv';
  a.click();
  URL.revokeObjectURL(url);
}
