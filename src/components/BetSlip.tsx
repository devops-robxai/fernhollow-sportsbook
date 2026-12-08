import { useState } from 'react';
import { formatOdds, type OddsFormat } from '../lib/odds';
import { canAccumulate, combinedOdds, potentialReturn, singlesReturns, type SlipItem, type SlipMode } from '../lib/slip';
import { validateStake } from '../lib/limits';
import { placeBets, type Bet, type NewBet } from '../lib/bets';

interface Props {
  items: SlipItem[];
  format: OddsFormat;
  stakeLimit: number;
  onRemove: (selectionId: string) => void;
  onClear: () => void;
  onPlaced: (bets: Bet[]) => void;
}

export default function BetSlip({ items, format, stakeLimit, onRemove, onClear, onPlaced }: Props) {
  const [mode, setMode] = useState<SlipMode>('singles');
  const [stakes, setStakes] = useState<Record<string, string>>({});
  const [accaStake, setAccaStake] = useState('');
  const [placing, setPlacing] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const acca = canAccumulate(items);
  const effectiveMode: SlipMode = items.length >= 2 && mode === 'accumulator' ? 'accumulator' : 'singles';
  const numericStakes: Record<string, number> = Object.fromEntries(items.map((i) => [i.selectionId, Number(stakes[i.selectionId] || 0)]));
  const accaOdds = combinedOdds(items);

  const singleErrors = items.map((i) => (stakes[i.selectionId] ? validateStake(numericStakes[i.selectionId], stakeLimit) : null));
  const accaError = accaStake ? validateStake(Number(accaStake), stakeLimit) : null;

  const totalStake = effectiveMode === 'singles' ? items.reduce((s, i) => s + numericStakes[i.selectionId], 0) : Number(accaStake || 0);
  const totalReturn = effectiveMode === 'singles' ? singlesReturns(items, numericStakes) : potentialReturn(Number(accaStake || 0), accaOdds);

  const canPlace =
    !placing &&
    items.length > 0 &&
    (effectiveMode === 'singles'
      ? items.some((i) => numericStakes[i.selectionId] > 0) && singleErrors.every((e) => e === null)
      : acca.ok && Number(accaStake) > 0 && accaError === null);

  async function place() {
    setPlacing(true);
    setMessage(null);
    let newBets: NewBet[];
    if (effectiveMode === 'singles') {
      newBets = items
        .filter((i) => numericStakes[i.selectionId] > 0)
        .map((i) => ({
          type: 'single',
          selections: `${i.label} (${i.fixtureName})`,
          leagues: i.league,
          stake: numericStakes[i.selectionId],
          odds: i.odds,
          potentialReturn: potentialReturn(numericStakes[i.selectionId], i.odds),
        }));
    } else {
      newBets = [
        {
          type: 'accumulator',
          selections: items.map((i) => `${i.label} (${i.fixtureName})`).join(' / '),
          leagues: [...new Set(items.map((i) => i.league))].join(' / '),
          stake: Number(accaStake),
          odds: accaOdds,
          potentialReturn: potentialReturn(Number(accaStake), accaOdds),
        },
      ];
    }
    const placed = await placeBets(newBets);
    setPlacing(false);
    setStakes({});
    setAccaStake('');
    setMessage(placed.length === 1 ? 'Bet placed.' : `${placed.length} bets placed.`);
    onPlaced(placed);
  }

  return (
    <aside className="slip">
      <div className="slip-head">
        <h2>Bet slip {items.length > 0 && <span className="count">{items.length}</span>}</h2>
        {items.length > 0 && <button className="link" onClick={onClear}>Clear</button>}
      </div>

      {items.length === 0 && <p className="muted">{message ?? 'Tap a price to add a selection.'}</p>}

      {items.length >= 2 && (
        <div className="tabs">
          <button className={effectiveMode === 'singles' ? 'tab active' : 'tab'} onClick={() => setMode('singles')}>Singles</button>
          <button className={effectiveMode === 'accumulator' ? 'tab active' : 'tab'} onClick={() => setMode('accumulator')}>Accumulator</button>
        </div>
      )}

      {items.map((i, idx) => (
        <div key={i.selectionId} className="slip-item">
          <div className="slip-item-top">
            <div>
              <strong>{i.label}</strong>
              <div className="muted small">{i.fixtureName}</div>
            </div>
            <div className="slip-odds">{formatOdds(i.odds, format)}</div>
            <button className="remove" aria-label="Remove selection" onClick={() => onRemove(i.selectionId)}>×</button>
          </div>
          {effectiveMode === 'singles' && (
            <>
              <label className="stake">
                Stake €
                <input
                  inputMode="decimal"
                  value={stakes[i.selectionId] ?? ''}
                  onChange={(e) => setStakes({ ...stakes, [i.selectionId]: e.target.value })}
                  placeholder="0.00"
                />
              </label>
              {singleErrors[idx] && <div className="error">{singleErrors[idx]}</div>}
            </>
          )}
        </div>
      ))}

      {effectiveMode === 'accumulator' && (
        <div className="acca">
          {acca.ok ? (
            <>
              <div className="acca-line">
                <span>{items.length}-fold accumulator</span>
                <strong>{formatOdds(accaOdds, format)}</strong>
              </div>
              <label className="stake">
                Stake €
                <input inputMode="decimal" value={accaStake} onChange={(e) => setAccaStake(e.target.value)} placeholder="0.00" />
              </label>
              {accaError && <div className="error">{accaError}</div>}
            </>
          ) : (
            <div className="error">{acca.reason}</div>
          )}
        </div>
      )}

      {items.length > 0 && (
        <div className="slip-foot">
          <div className="totals">
            <span>Total stake</span>
            <strong>€{totalStake.toFixed(2)}</strong>
          </div>
          <div className="totals">
            <span>Potential returns</span>
            <strong>€{totalReturn.toFixed(2)}</strong>
          </div>
          <button className="place" disabled={!canPlace} onClick={place}>
            {placing ? 'Placing…' : 'Place bet'}
          </button>
          {message && <p className="ok">{message}</p>}
        </div>
      )}
    </aside>
  );
}
