import { useEffect, useState } from 'react';
import { fixtures } from './data/fixtures';
import type { OddsFormat } from './lib/odds';
import type { SlipItem } from './lib/slip';
import { clearBets, loadBets, saveBets, type Bet } from './lib/bets';
import { clearStakeLimit, DEFAULT_STAKE_LIMIT, loadStakeLimit, saveStakeLimit } from './lib/limits';
import FixtureList from './components/FixtureList';
import BetSlip from './components/BetSlip';
import BetHistory from './components/BetHistory';
import LimitsPanel from './components/LimitsPanel';

export default function App() {
  const [format, setFormat] = useState<OddsFormat>('decimal');
  const [slip, setSlip] = useState<SlipItem[]>([]);
  const [bets, setBets] = useState<Bet[]>(() => loadBets());
  const [stakeLimit, setStakeLimit] = useState<number>(() => loadStakeLimit());
  const [view, setView] = useState<'sports' | 'bets'>('sports');
  const [showLimits, setShowLimits] = useState(false);

  useEffect(() => saveBets(bets), [bets]);

  function toggle(item: SlipItem) {
    setSlip((s) => (s.some((i) => i.selectionId === item.selectionId) ? s.filter((i) => i.selectionId !== item.selectionId) : [...s, item]));
  }

  function resetDemoData() {
    clearBets();
    clearStakeLimit();
    setBets([]);
    setStakeLimit(DEFAULT_STAKE_LIMIT);
    setSlip([]);
    setView('sports');
  }

  return (
    <div className="app">
      <header>
        <div className="brand">
          <span className="logo">◆</span> Fernhollow <span className="brand-sub">Sportsbook</span>
          <span className="proto">Prototype · sample data</span>
        </div>
        <nav>
          <button className={view === 'sports' ? 'nav active' : 'nav'} onClick={() => setView('sports')}>Football</button>
          <button className={view === 'bets' ? 'nav active' : 'nav'} onClick={() => setView('bets')}>My bets ({bets.length})</button>
        </nav>
        <div className="controls">
          <label className="toggle">
            Odds
            <select value={format} onChange={(e) => setFormat(e.target.value as OddsFormat)}>
              <option value="decimal">Decimal</option>
              <option value="fractional">Fractional</option>
            </select>
          </label>
          <button className="secondary" onClick={() => setShowLimits(true)}>Limits · €{stakeLimit.toFixed(0)}</button>
        </div>
      </header>

      <main>
        {view === 'sports' ? (
          <>
            <FixtureList fixtures={fixtures} format={format} slip={slip} onToggle={toggle} />
            <BetSlip
              items={slip}
              format={format}
              stakeLimit={stakeLimit}
              onRemove={(id) => setSlip((s) => s.filter((i) => i.selectionId !== id))}
              onClear={() => setSlip([])}
              onPlaced={(placed) => {
                setBets((b) => [...b, ...placed]);
                setSlip([]);
              }}
            />
          </>
        ) : (
          <BetHistory bets={bets} />
        )}
      </main>

      <footer>
        <strong>18+</strong> · Play responsibly · Set a stake limit any time from <button className="link" onClick={() => setShowLimits(true)}>Limits</button>.
        This is a prototype: no real money, no real odds.
        <button className="link" onClick={resetDemoData}>Reset demo data</button>
      </footer>

      {showLimits && (
        <LimitsPanel
          limit={stakeLimit}
          onClose={() => setShowLimits(false)}
          onSave={(n) => {
            setStakeLimit(n);
            saveStakeLimit(n);
            setShowLimits(false);
          }}
        />
      )}
    </div>
  );
}
